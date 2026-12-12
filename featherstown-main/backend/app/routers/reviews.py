from datetime import datetime, timezone
from typing import Dict, Any, Optional
from fastapi import APIRouter, HTTPException, Query, status, Depends
from pymongo import DESCENDING
from bson import ObjectId

from app.database import reviews_col
from app.utils import serialize_doc, is_valid_object_id, to_object_id
from app.auth import get_optional_user

router = APIRouter(prefix="/api/reviews", tags=["Reviews"])

@router.get("")
@router.get("/")
async def get_reviews(
    category: Optional[str] = Query(None),
    sort: Optional[str] = Query("latest"),
    min_rating: Optional[int] = Query(None),
    limit: int = Query(50, ge=1, le=200),
):
    filter_query: Dict[str, Any] = {"status": "approved"}
    if category and category.lower() != "all":
        filter_query["category"] = category.lower()
    if min_rating and 1 <= min_rating <= 5:
        filter_query["rating"] = {"$gte": min_rating}

    sort_field = "createdAt"
    if sort == "highest":
        sort_field = "rating"
    elif sort == "helpful":
        sort_field = "helpfulCount"

    cursor = reviews_col.find(filter_query).sort(sort_field, DESCENDING).limit(limit)
    reviews = await cursor.to_list(length=limit)
    return serialize_doc(reviews)

@router.get("/stats")
async def get_review_stats():
    """Returns aggregated review statistics: total reviews, average score, star distribution."""

    cursor = reviews_col.find({"status": "approved"})
    all_reviews = await cursor.to_list(length=1000)

    total = len(all_reviews)
    if total == 0:
        return {
            "totalReviews": 0,
            "averageRating": 5.0,
            "starCounts": {5: 0, 4: 0, 3: 0, 2: 0, 1: 0},
            "recommendationRate": 100,
            "verifiedCount": 0,
        }

    sum_ratings = sum(r.get("rating", 5) for r in all_reviews)
    avg_rating = round(sum_ratings / total, 1)

    star_counts = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0}
    verified_count = 0
    recommended_count = 0

    for r in all_reviews:
        r_num = int(r.get("rating", 5))
        if 1 <= r_num <= 5:
            star_counts[r_num] += 1
        if r_num >= 4:
            recommended_count += 1
        if r.get("isVerified", False):
            verified_count += 1

    recommendation_rate = round((recommended_count / total) * 100)

    return {
        "totalReviews": total,
        "averageRating": avg_rating,
        "starCounts": star_counts,
        "recommendationRate": recommendation_rate,
        "verifiedCount": verified_count,
    }

@router.post("", status_code=status.HTTP_201_CREATED)
@router.post("/", status_code=status.HTTP_201_CREATED)
async def add_review(
    body: Dict[str, Any],
    user: Optional[Dict[str, Any]] = Depends(get_optional_user),
):
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"msg": "Please sign in or create an account to share a verified customer review."},
        )

    name = body.get("name") or user.get("name")
    title = body.get("title")
    comment = body.get("comment")
    rating = body.get("rating")
    category = body.get("category")
    product_or_breed = body.get("productOrBreed")
    location = body.get("location")
    avatar = body.get("avatar")

    if not name or not isinstance(name, str) or not name.strip():
        raise HTTPException(status_code=400, detail={"msg": "Name is required"})
    if not comment or not isinstance(comment, str) or not comment.strip():
        raise HTTPException(status_code=400, detail={"msg": "Comment is required"})

    try:
        r_num = int(rating) if rating is not None else 5
        r_num = max(1, min(5, r_num))
    except (ValueError, TypeError):
        r_num = 5

    now = datetime.now(timezone.utc)
    review_doc = {
        "name": name.strip()[:80],
        "title": str(title).strip()[:120] if title else f"Wonderful experience with FeatherTown!",
        "rating": r_num,
        "comment": comment.strip()[:2000],
        "category": str(category).strip().lower() if category else "general",
        "productOrBreed": str(product_or_breed).strip()[:80] if product_or_breed else "Companion Bird & Supplies",
        "location": str(location).strip()[:80] if location else "India",
        "avatar": str(avatar).strip() if avatar else "/avatars/cockatiel.svg",
        "isVerified": True,
        "helpfulCount": 0,
        "status": "approved",
        "createdAt": now,
        "updatedAt": now,
    }

    result = await reviews_col.insert_one(review_doc)
    review_doc["_id"] = result.inserted_id
    return serialize_doc(review_doc)

@router.post("/{review_id}/helpful")
async def mark_review_helpful(review_id: str):
    """Increments the helpful vote count for a review."""
    if not is_valid_object_id(review_id):
        raise HTTPException(status_code=400, detail={"msg": "Invalid review ID"})

    obj_id = to_object_id(review_id)
    updated = await reviews_col.find_one_and_update(
        {"_id": obj_id},
        {"$inc": {"helpfulCount": 1}},
        return_document=True,
    )

    if not updated:
        raise HTTPException(status_code=404, detail={"msg": "Review not found"})

    return {
        "success": True,
        "helpfulCount": updated.get("helpfulCount", 1),
    }

@router.get("/all")
async def get_all_reviews():
    cursor = reviews_col.find().sort("createdAt", DESCENDING).limit(200)
    reviews = await cursor.to_list(length=200)
    return serialize_doc(reviews)

@router.post("/add", status_code=status.HTTP_201_CREATED)
async def add_review_legacy(body: Dict[str, Any]):
    return await add_review(body)
