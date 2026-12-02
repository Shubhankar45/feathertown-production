import { useEffect, useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ShoppingBag, Search, Star, CheckCircle2, Plus, Minus } from "lucide-react";
import PageBanner from "../components/PageBanner";
import SEOHead from "../components/SEOHead";
import { useCart } from "../context/CartContext";
import { useSettings } from "../context/SettingsContext";
import { toast } from "../components/ui/Toast";
import { trackAddToCart } from "../utils/analytics";
import { resolveProductImage } from "../utils/productImages";

export default function Accessories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";
  const badgeFilter = searchParams.get("badge") || "";

  const [items, setItems] = useState([]);
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);

  const { items: cartItems, addItem, updateQuantity } = useCart();
  const { settings } = useSettings();

  // Keep category & search synced when user clicks navbar links while on /accessories
  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const categories = useMemo(() => {
    const configured = settings?.accessoryCategories || [];
    const fromItems = items.map((i) => i.category).filter(Boolean);
    const combined = Array.from(new Set([...configured, ...fromItems]));
    return ["All", ...(combined.length > 0 ? combined : ["Cages", "Food", "Toys", "Perches", "Waterers", "Health"])];
  }, [settings?.accessoryCategories, items]);

  useEffect(() => {
    setLoading(true);
    fetch("/api/accessories")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(
            data.map((d) => ({
              ...d,
              id: d._id || d.id,
              badge: d.badge || (d.isBestSeller ? "Bestseller" : d.stock > 0 ? "Popular" : "Sold Out"),
              rating: d.rating || 4.9,
              reviewsCount: d.reviewsCount || 120,
              image: resolveProductImage(d),
            }))
          );
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        if (category === "All") return true;
        return item.category?.toLowerCase() === category.toLowerCase();
      })
      .filter((item) => {
        if (!badgeFilter) return true;
        if (badgeFilter.toLowerCase() === "sale") {
          return (item.mrp && item.mrp > item.price) || /sale|bestseller|popular/i.test(item.badge || "");
        }
        return (item.badge || "").toLowerCase() === badgeFilter.toLowerCase();
      })
      .filter((item) => {
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          item.name?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sort === "price_asc") return a.price - b.price;
        if (sort === "price_desc") return b.price - a.price;
        return 0;
      });
  }, [items, category, badgeFilter, search, sort]);

  const handleSelectCategory = (c) => {
    setCategory(c);
    const next = new URLSearchParams(searchParams);
    if (c === "All") {
      next.delete("category");
    } else {
      next.set("category", c);
    }
    setSearchParams(next);
  };

  const handleAddToCart = (product) => {
    addItem({ ...product, image: resolveProductImage(product) }, 1);
    trackAddToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div style={{ background: "#FAF8F5", color: "#152B17", fontFamily: "Outfit, system-ui, sans-serif", minHeight: "100vh" }}>
      <SEOHead
        title="Shop Pet Food, Cages, Toys & Accessories | FeatherTown Pet Shop"
        description="Shop quality pet bird food, spacious cages, natural wood perches, foraging toys, and care essentials with fast delivery across India."
      />

      <PageBanner
        eyebrow="Pet Supplies Shop"
        title="Shop Pet Food,"
        accent="Cages & Accessories"
        desc="Everything your pet bird needs — nutritious seed blends, spacious cages, perches, toys & daily care."
      />

      <div style={{ width: "100%", maxWidth: "100%", margin: "0 auto", padding: "24px clamp(10px, 1.4vw, 20px) 80px" }}>
        {/* Filter, Search & Sort Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
            background: "#FFFFFF",
            padding: "16px clamp(14px, 3vw, 22px)",
            borderRadius: 20,
            boxShadow: "0 2px 10px rgba(21, 43, 23, 0.04)",
            border: "1px solid #E2DDD3",
          }}
        >
          {/* Category Filter Pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            {categories.map((c) => {
              const active = category.toLowerCase() === c.toLowerCase();
              return (
                <button
                  key={c}
                  onClick={() => handleSelectCategory(c)}
                  className="t-btn-press"
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: active ? 800 : 600,
                    cursor: "pointer",
                    border: active ? "1.5px solid #1B3B22" : "1.5px solid #E2DDD3",
                    background: active ? "#1B3B22" : "#FAF8F5",
                    color: active ? "#FFFFFF" : "#152B17",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Search, Item Count & Sort */}
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#736B5E", marginRight: 4 }}>
              {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"}
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              style={{
                padding: "9px 14px",
                borderRadius: 12,
                border: "1.5px solid #E2DDD3",
                fontSize: 13,
                outline: "none",
                background: "#FAF8F5",
                color: "#152B17",
                minWidth: "min(100%, 190px)",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#1B3B22";
                e.target.style.background = "#FFFFFF";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#E2DDD3";
                e.target.style.background = "#FAF8F5";
              }}
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{
                padding: "9px 14px",
                borderRadius: 12,
                border: "1.5px solid #E2DDD3",
                fontSize: 13,
                fontWeight: 600,
                outline: "none",
                background: "#FAF8F5",
                color: "#152B17",
                cursor: "pointer",
              }}
            >
              <option value="">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(clamp(180px, 24vw, 270px), 1fr))",
              gap: "clamp(14px, 2.5vw, 22px)",
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                style={{
                  background: "#FFFFFF",
                  borderRadius: 20,
                  border: "1px solid #E2DDD3",
                  overflow: "hidden",
                  height: 360,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="ft-shimmer" style={{ height: 200, width: "100%", background: "#FAF8F5" }} />
                <div style={{ padding: 16, flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="ft-shimmer" style={{ height: 16, width: "80%", borderRadius: 6 }} />
                  <div className="ft-shimmer" style={{ height: 14, width: "45%", borderRadius: 6 }} />
                  <div className="ft-shimmer" style={{ height: 38, width: "100%", borderRadius: 999, marginTop: "auto" }} />
                </div>
              </div>
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 24,
              border: "1px solid #E2DDD3",
              padding: "60px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
              <Search size={44} color="#736B5E" strokeWidth={1.8} />
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: "#152B17", marginBottom: 6 }}>
              No matching products found
            </h3>
            <p style={{ fontSize: 14, color: "#736B5E", marginBottom: 20 }}>
              Try another search term or view all products in our pet shop.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSearchParams({});
              }}
              style={{
                background: "#1B3B22",
                color: "#FFFFFF",
                border: "none",
                padding: "10px 22px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(clamp(160px, 22vw, 275px), 1fr))",
              gap: "clamp(12px, 2.2vw, 24px)",
            }}
          >
            {filteredItems.map((prod) => {
              const prodId = prod._id || prod.id;
              const inCart = cartItems.find((c) => c.id === prodId);
              const mrpVal = prod.mrp || prod.originalPrice;
              const discountPct =
                mrpVal && mrpVal > prod.price ? Math.round(((mrpVal - prod.price) / mrpVal) * 100) : 0;
              const outOfStock = prod.stock !== undefined && prod.stock <= 0;
              const imgSrc = resolveProductImage(prod);

              return (
                <div
                  key={prodId}
                  className="t-hover-lift group"
                  style={{
                    borderRadius: 20,
                    background: "#FFFFFF",
                    border: "1px solid #E2DDD3",
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    boxShadow: "0 2px 10px rgba(21, 43, 23, 0.03)",
                  }}
                >
                  {/* Image */}
                  <Link
                    to={`/accessories/${prod.slug || prodId}`}
                    className="t-img-zoom block relative"
                    style={{
                      aspectRatio: "1/1",
                      background: "#FAF8F5",
                      borderRadius: 14,
                      overflow: "hidden",
                      border: "1px solid #EFECE4",
                      marginBottom: 12,
                    }}
                  >
                    {prod.badge && (
                      <span
                        style={{
                          position: "absolute",
                          top: 10,
                          left: 10,
                          zIndex: 10,
                          background: "#1B3B22",
                          color: "#FFFFFF",
                          fontSize: 10,
                          fontWeight: 800,
                          padding: "3px 9px",
                          borderRadius: 999,
                        }}
                      >
                        {prod.badge}
                      </span>
                    )}
                    {discountPct > 0 && (
                      <span
                        style={{
                          position: "absolute",
                          top: 10,
                          right: 10,
                          zIndex: 10,
                          background: "#D9381E",
                          color: "#FFFFFF",
                          fontSize: 10,
                          fontWeight: 800,
                          padding: "3px 8px",
                          borderRadius: 999,
                        }}
                      >
                        {discountPct}% OFF
                      </span>
                    )}
                    <img
                      src={imgSrc}
                      alt={prod.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>

                  {/* Category & Stock */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 800,
                        textTransform: "uppercase",
                        color: "#1B3B22",
                        letterSpacing: 0.6,
                      }}
                    >
                      {prod.category}
                    </span>
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: outOfStock ? "#D9381E" : "#1B3B22",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 3,
                      }}
                    >
                      <CheckCircle2 size={11} strokeWidth={2.4} />
                      {outOfStock ? "Out of Stock" : "In Stock"}
                    </span>
                  </div>

                  {/* Product Title */}
                  <Link
                    to={`/accessories/${prod.slug || prodId}`}
                    style={{
                      fontSize: 14.5,
                      fontWeight: 700,
                      color: "#152B17",
                      textDecoration: "none",
                      lineHeight: 1.35,
                      marginBottom: 8,
                      minHeight: 40,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {prod.name}
                  </Link>

                  {/* Rating */}
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11.5, marginBottom: 10 }}>
                    <span style={{ display: "inline-flex", gap: 2, color: "#1B3B22" }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill="#1B3B22" strokeWidth={0} />
                      ))}
                    </span>
                    <span style={{ fontWeight: 700, color: "#152B17" }}>{prod.rating}</span>
                    <span style={{ color: "#736B5E" }}>({prod.reviewsCount || 120})</span>
                  </div>

                  {/* Price & Add to Cart */}
                  <div style={{ marginTop: "auto" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 10 }}>
                      <span style={{ fontSize: 18, fontWeight: 900, color: "#152B17" }}>
                        ₹{Number(prod.price).toLocaleString("en-IN")}
                      </span>
                      {mrpVal && mrpVal > prod.price && (
                        <span style={{ fontSize: 12, color: "#736B5E", textDecoration: "line-through" }}>
                          ₹{Number(mrpVal).toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    {inCart ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          background: "#1B3B22",
                          color: "#FFFFFF",
                          borderRadius: 999,
                          padding: "4px 6px",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(prodId, inCart.quantity - 1)}
                          aria-label="Decrease quantity"
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.16)",
                            color: "#FFFFFF",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Minus size={14} strokeWidth={2.4} />
                        </button>
                        <span style={{ fontSize: 13, fontWeight: 800 }}>{inCart.quantity} in Cart</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(prodId, inCart.quantity + 1)}
                          aria-label="Increase quantity"
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            background: "rgba(255,255,255,0.16)",
                            color: "#FFFFFF",
                            border: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                          }}
                        >
                          <Plus size={14} strokeWidth={2.4} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={outOfStock}
                        onClick={() => handleAddToCart(prod)}
                        className="t-btn-press"
                        style={{
                          width: "100%",
                          background: outOfStock ? "#E2DDD3" : "#D9381E",
                          color: outOfStock ? "#736B5E" : "#FFFFFF",
                          border: "none",
                          padding: "10px 12px",
                          borderRadius: 999,
                          fontSize: 13,
                          fontWeight: 800,
                          cursor: outOfStock ? "not-allowed" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          boxShadow: outOfStock ? "none" : "0 3px 10px rgba(217, 56, 30, 0.25)",
                        }}
                      >
                        <ShoppingBag size={14} strokeWidth={2.2} />
                        <span>{outOfStock ? "Out of Stock" : "Add to Cart"}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
