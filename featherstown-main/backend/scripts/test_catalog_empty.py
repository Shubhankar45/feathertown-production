"""Offline regressions for catalogs deliberately cleared by an administrator.

Run with: python scripts/test_catalog_empty.py

Load the actual function definitions without importing the app's environment,
database client, or HTTP framework. Collections are mocked; this test never
reads credentials or contacts MongoDB and needs only Python's standard library.
"""

import ast
import copy
from datetime import datetime, timezone
from pathlib import Path
import runpy
import sys
from types import SimpleNamespace
from typing import Any, Dict, Optional
import unittest
from unittest.mock import AsyncMock, MagicMock


APP = Path(__file__).resolve().parents[1] / "app"
DEFAULTS = runpy.run_path(str(APP / "seed_data.py"))


def load_functions(relative_path, names, namespace):
    """Run production function bodies, with decorators/dependencies replaced."""
    path = APP / relative_path
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    definitions = []
    for node in tree.body:
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name in names:
            node.decorator_list = []
            definitions.append(node)
    if {node.name for node in definitions} != set(names):
        raise AssertionError(f"Missing function in {relative_path}: {names}")
    module = ast.Module(body=definitions, type_ignores=[])
    exec(compile(module, str(path), "exec"), namespace)


def empty_collection():
    collection = MagicMock()
    collection.create_index = AsyncMock()
    collection.count_documents = AsyncMock(return_value=0)
    collection.insert_one = AsyncMock()
    collection.insert_many = AsyncMock()
    collection.update_one = AsyncMock()
    collection.update_many = AsyncMock()
    collection.distinct = AsyncMock(return_value=[])
    cursor = MagicMock()
    cursor.sort.return_value = cursor
    cursor.limit.return_value = cursor
    cursor.to_list = AsyncMock(return_value=[])
    collection.find.return_value = cursor
    collection.aggregate.return_value = cursor
    return collection


def category_namespace(document):
    settings = empty_collection()
    settings.find_one = AsyncMock(side_effect=lambda *_: copy.deepcopy(document))

    async def update(_query, changes):
        document.update(copy.deepcopy(changes.get("$set", {})))
        for key, value in changes.get("$push", {}).items():
            document.setdefault(key, []).append(value)

    settings.update_one.side_effect = update
    namespace = {
        "Dict": Dict, "Any": Any,
        "datetime": datetime, "timezone": timezone,
        "DEFAULT_SETTINGS": copy.deepcopy(DEFAULTS["DEFAULT_SETTINGS"]),
        "DEFAULT_BIRD_CATEGORIES": DEFAULTS["DEFAULT_BIRD_CATEGORIES"],
        "DEFAULT_ACCESSORY_CATEGORIES": DEFAULTS["DEFAULT_ACCESSORY_CATEGORIES"],
        "settings_col": settings,
        "birds_col": empty_collection(),
        "accessories_col": empty_collection(),
    }
    load_functions("routers/categories.py", ["get_or_create_settings", "get_categories_payload"], namespace)
    load_functions("routers/admin.py", ["admin_add_category", "admin_update_category", "admin_delete_category"], namespace)
    return namespace


class EmptyCatalogTests(unittest.IsolatedAsyncioTestCase):
    async def test_repeated_startup_keeps_catalog_empty_and_initializes_indexes(self):
        namespace = {
            "sys": sys, "datetime": datetime, "timezone": timezone,
            "ASCENDING": 1, "DESCENDING": -1, "TEXT": "text",
            "db_name": "offline-test", "print": MagicMock(),
            "client": SimpleNamespace(admin=SimpleNamespace(command=AsyncMock())),
            "DEFAULT_SETTINGS": copy.deepcopy(DEFAULTS["DEFAULT_SETTINGS"]),
            "auto_sync_orders_finance": AsyncMock(),
        }
        tree = ast.parse((APP / "database.py").read_text(encoding="utf-8"))
        for node in tree.body:
            if isinstance(node, ast.Assign):
                for target in node.targets:
                    if isinstance(target, ast.Name) and target.id.endswith("_col"):
                        namespace[target.id] = empty_collection()
        settings_doc = {
            **copy.deepcopy(DEFAULTS["DEFAULT_SETTINGS"]),
            "birdCategories": [], "accessoryCategories": [],
        }
        namespace["settings_col"].find_one = AsyncMock(return_value=settings_doc)
        load_functions("database.py", ["init_db"], namespace)

        await namespace["init_db"]()
        await namespace["init_db"]()

        self.assertEqual(namespace["auto_sync_orders_finance"].await_count, 2)
        for key in ["birds_col", "accessories_col", "reviews_col"]:
            namespace[key].insert_one.assert_not_called()
            namespace[key].insert_many.assert_not_called()
        self.assertEqual(namespace["birds_col"].create_index.await_count, 4)
        namespace["settings_col"].update_one.assert_not_called()

    async def test_empty_categories_stay_empty_after_repeated_reads(self):
        doc = {"key": "store_settings", "birdCategories": [], "accessoryCategories": []}
        namespace = category_namespace(doc)
        for _ in range(2):
            result = await namespace["get_categories_payload"]()
            self.assertEqual(result["birdCategories"], [])
            self.assertEqual(result["accessoryCategories"], [])
        namespace["settings_col"].update_one.assert_not_called()

    async def test_missing_category_fields_are_still_backfilled(self):
        doc = {"key": "store_settings", "birdCategories": []}
        namespace = category_namespace(doc)
        result = await namespace["get_categories_payload"]()
        self.assertEqual(result["birdCategories"], [])
        self.assertEqual(result["accessoryCategories"], DEFAULTS["DEFAULT_ACCESSORY_CATEGORIES"])

    async def test_delete_last_category_then_add_category_does_not_restore_defaults(self):
        for kind, key, defaults_key in [
            ("birds", "birdCategories", "DEFAULT_BIRD_CATEGORIES"),
            ("accessories", "accessoryCategories", "DEFAULT_ACCESSORY_CATEGORIES"),
        ]:
            with self.subTest(kind=kind):
                doc = {"key": "store_settings", "birdCategories": [], "accessoryCategories": []}
                doc[key] = ["Last category"]
                namespace = category_namespace(doc)
                result = await namespace["admin_delete_category"]({"type": kind, "name": "Last category"})
                self.assertEqual(result[key], [])
                name = DEFAULTS[defaults_key][0]
                result = await namespace["admin_add_category"]({"type": kind, "name": name})
                self.assertEqual(result[key], [name])
                self.assertEqual(doc[key], [name])

    async def test_edit_or_delete_empty_category_list_does_not_restore_defaults(self):
        for kind, key in [("birds", "birdCategories"), ("accessories", "accessoryCategories")]:
            with self.subTest(kind=kind):
                doc = {"key": "store_settings", "birdCategories": [], "accessoryCategories": []}
                namespace = category_namespace(doc)
                result = await namespace["admin_delete_category"]({"type": kind, "name": "Missing"})
                self.assertEqual(result[key], [])
                result = await namespace["admin_update_category"]({
                    "type": kind, "oldName": "Missing", "newName": "Custom", "updateProducts": False,
                })
                self.assertEqual(result[key], ["Custom"])

    async def test_public_review_reads_leave_deleted_reviews_empty(self):
        collection = empty_collection()
        namespace = {
            "Dict": Dict, "Any": Any, "Optional": Optional,
            "Query": lambda default, **_: default,
            "DESCENDING": -1, "reviews_col": collection,
            "serialize_doc": lambda value: value,
        }
        load_functions("routers/reviews.py", ["get_reviews", "get_review_stats", "get_all_reviews"], namespace)
        for _ in range(2):
            self.assertEqual(await namespace["get_reviews"](), [])
            self.assertEqual(await namespace["get_all_reviews"](), [])
            self.assertEqual((await namespace["get_review_stats"]())["totalReviews"], 0)
        collection.insert_one.assert_not_called()
        collection.insert_many.assert_not_called()


if __name__ == "__main__":
    unittest.main(verbosity=2)
