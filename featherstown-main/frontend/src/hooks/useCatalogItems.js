import { useCallback, useEffect, useRef, useState } from "react";

const identity = (item) => item;

// The admin APK updates the same API. Refresh open storefronts without requiring
// a full reload, and never replace an empty catalog with sample inventory.
export default function useCatalogItems(url, normalize = identity) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const request = useRef(null);

  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    try {
      const response = await fetch(url, { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error("Unable to load the catalog. Please try again.");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Unable to load the catalog. Please try again.");
      if (controller.signal.aborted) return;
      setItems(data.map(normalize));
      setError(null);
    } catch (err) {
      if (controller.signal.aborted) return;
      setItems([]);
      setError(err.message);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [url, normalize]);

  useEffect(() => {
    const initialTimer = window.setTimeout(refresh, 0);
    const refreshVisible = () => {
      if (document.visibilityState !== "hidden") refresh();
    };
    window.addEventListener("focus", refreshVisible);
    document.addEventListener("visibilitychange", refreshVisible);
    const timer = window.setInterval(refreshVisible, 30000);
    return () => {
      request.current?.abort();
      window.clearTimeout(initialTimer);
      window.removeEventListener("focus", refreshVisible);
      document.removeEventListener("visibilitychange", refreshVisible);
      window.clearInterval(timer);
    };
  }, [refresh]);

  return { items, loading, error, refresh };
}
