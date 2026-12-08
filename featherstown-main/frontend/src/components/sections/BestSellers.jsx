import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowRight, Plus, Minus, CheckCircle2 } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { toast } from "../ui/Toast";
import { trackAddToCart } from "../../utils/analytics";
import { resolveProductImage } from "../../utils/productImages";

const FALLBACK_PRODUCTS = [
  {
    id: "prod-1",
    _id: "prod-1",
    slug: "foraging-coconut-shell-toy",
    name: "Foraging Bell & Coconut Shell Chew Toy",
    category: "Toys",
    price: 449,
    mrp: 599,
    stock: 22,
    badge: "Bestseller",
    rating: 4.8,
    reviewsCount: 1312,
    image: "/assets/products/foraging-toy.jpg",
  },
  {
    id: "prod-2",
    _id: "prod-2",
    slug: "all-natural-conure-blend-1kg",
    name: "All-Natural Fruity Bird Seed Blend (1 kg)",
    category: "Food",
    price: 649,
    mrp: 899,
    stock: 35,
    badge: "Popular",
    rating: 4.9,
    reviewsCount: 892,
    image: "/assets/products/seed-blend.jpg",
  },
  {
    id: "prod-3",
    _id: "prod-3",
    slug: "deluxe-flight-cage-playtop",
    name: "Deluxe Flight Cage with Rooftop Playtop",
    category: "Cages",
    price: 3499,
    mrp: 4999,
    stock: 12,
    badge: "Bestseller",
    rating: 5.0,
    reviewsCount: 1245,
    image: "/assets/products/flight-cage.jpg",
  },
  {
    id: "prod-4",
    _id: "prod-4",
    slug: "natural-java-wood-perch-30cm",
    name: "Natural Java Wood Multi-Branch Perch (30 cm)",
    category: "Perches",
    price: 799,
    mrp: 1199,
    stock: 18,
    badge: "Top Rated",
    rating: 5.0,
    reviewsCount: 734,
    image: "/assets/products/java-perch.jpg",
  },
];

export default function BestSellers() {
  const { items: cartItems, addItem, updateQuantity } = useCart();
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [activeCat, setActiveCat] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/accessories?limit=16")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const enriched = data.map((item, idx) => ({
            ...item,
            id: item._id || item.id,
            price: Number(item.price) || 499,
            mrp: Number(item.mrp || item.originalPrice) || null,
            rating: item.rating || 4.9,
            reviewsCount: item.reviewsCount || 180 + idx * 45,
            image: resolveProductImage(item),
          }));
          setProducts(enriched);
        }
      })
      .catch((err) => console.error("Failed to load best sellers:", err))
      .finally(() => setLoading(false));
  }, []);

  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))).slice(0, 5)];
  const visibleProducts = (activeCat === "All"
    ? products
    : products.filter((p) => p.category?.toLowerCase() === activeCat.toLowerCase())
  ).slice(0, 8);

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ ...product, image: resolveProductImage(product) }, 1);
    trackAddToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <section
      style={{
        padding: "clamp(28px, 3.2vw, 44px) clamp(10px, 1.4vw, 20px)",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        background: "#FFFFFF",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
    >
      {/* Section Header + Inline Category Switcher */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 14,
          marginBottom: "clamp(16px, 2vw, 22px)",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "clamp(20px, 2vw, 25px)",
              fontWeight: 800,
              color: "#152B17",
              letterSpacing: "-0.02em",
              margin: "0 0 4px 0",
            }}
          >
            Best Selling Pet Supplies
          </h2>
          <p style={{ fontSize: 13.5, color: "#736B5E", margin: 0 }}>
            Trusted nutrition, flight cages, java perches &amp; enrichment toys shipped fast.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
            {cats.map((c) => {
              const isAct = activeCat === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCat(c)}
                  className="t-btn-press"
                  style={{
                    padding: "6px 13px",
                    borderRadius: 999,
                    fontSize: 12.5,
                    fontWeight: isAct ? 700 : 600,
                    cursor: "pointer",
                    border: `1px solid ${isAct ? "#1B3B22" : "#E2DDD3"}`,
                    background: isAct ? "#1B3B22" : "#FAF8F5",
                    color: isAct ? "#FFFFFF" : "#152B17",
                    transition: "all 0.16s ease",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <Link
            to="/accessories"
            className="t-btn-press"
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#1B3B22",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              background: "#FFFFFF",
              border: "1px solid #E2DDD3",
              padding: "6px 14px",
              borderRadius: 999,
            }}
          >
            <span>View All</span>
            <ArrowRight size={14} strokeWidth={2.2} />
          </Link>
        </div>
      </div>

      {/* Responsive E-Com Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, clamp(148px, 21vw, 270px)), 1fr))",
          gap: "clamp(10px, 1.3vw, 16px)",
        }}
      >
        {visibleProducts.map((prod) => {
          const prodId = prod.id || prod._id;
          const inCart = cartItems.find((c) => c.id === prodId);
          const mrpVal = prod.mrp || prod.originalPrice;
          const discountPct =
            mrpVal && mrpVal > prod.price ? Math.round(((mrpVal - prod.price) / mrpVal) * 100) : 0;
          const imgSrc = prod.image || resolveProductImage(prod);
          const outOfStock = prod.stock !== undefined && prod.stock <= 0;

          return (
            <div
              key={prodId}
              className="t-hover-lift group"
              style={{
                background: "#FFFFFF",
                borderRadius: 14,
                border: "1px solid #E2DDD3",
                padding: 12,
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* Clean Image Viewport (Single crisp tag max) */}
              <Link
                to={`/accessories/${prod.slug || prodId}`}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  background: "#F7F5F0",
                  borderRadius: 10,
                  overflow: "hidden",
                  marginBottom: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                {discountPct > 0 ? (
                  <span
                    className="t-nums"
                    style={{
                      position: "absolute",
                      top: 8,
                      left: 8,
                      zIndex: 2,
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
                ) : prod.badge ? (
                  <span
                    style={{
                      position: "absolute",
                      top: 8,
                      left: 8,
                      zIndex: 2,
                      background: "#1B3B22",
                      color: "#FFFFFF",
                      fontSize: 10,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {prod.badge}
                  </span>
                ) : null}

                <img
                  src={imgSrc}
                  alt={prod.name}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.35s ease",
                  }}
                  className="group-hover:scale-105"
                />
              </Link>

              {/* Category & Rating */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 6,
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#736B5E",
                  }}
                >
                  {prod.category || "Pet Care"}
                </span>
                <span className="t-nums" style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 11.5, fontWeight: 700, color: "#152B17" }}>
                  <Star size={11} fill="#1B3B22" strokeWidth={0} />
                  {prod.rating}
                </span>
              </div>

              {/* Title */}
              <Link
                to={`/accessories/${prod.slug || prodId}`}
                style={{
                  textDecoration: "none",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#152B17",
                  lineHeight: 1.32,
                  marginBottom: 10,
                  minHeight: 36,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {prod.name}
              </Link>

              {/* Price + Action Row */}
              <div
                style={{
                  marginTop: "auto",
                  paddingTop: 10,
                  borderTop: "1px solid #EFECE4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <div className="t-nums" style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                  <span style={{ fontSize: 15.5, fontWeight: 800, color: "#152B17", letterSpacing: "-0.015em", lineHeight: 1.1 }}>
                    ₹{Number(prod.price).toLocaleString("en-IN")}
                  </span>
                  {mrpVal && mrpVal > prod.price && (
                    <span style={{ fontSize: 11, color: "#736B5E", textDecoration: "line-through" }}>
                      ₹{Number(mrpVal).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {inCart ? (
                  <div
                    className="t-nums"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      background: "#1B3B22",
                      color: "#FFFFFF",
                      borderRadius: 999,
                      padding: "3px 5px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        updateQuantity(prodId, inCart.quantity - 1);
                      }}
                      aria-label="Decrease quantity"
                      style={{
                        width: 24,
                        height: 24,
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
                      <Minus size={12} strokeWidth={2.4} />
                    </button>
                    <span style={{ fontSize: 12, fontWeight: 800, minWidth: 16, textAlign: "center" }}>
                      {inCart.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        updateQuantity(prodId, inCart.quantity + 1);
                      }}
                      aria-label="Increase quantity"
                      style={{
                        width: 24,
                        height: 24,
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
                      <Plus size={12} strokeWidth={2.4} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={outOfStock || (loading && products.length === 0)}
                    onClick={(e) => handleAddToCart(prod, e)}
                    className="t-btn-press"
                    style={{
                      background: outOfStock ? "#E2DDD3" : "#D9381E",
                      color: outOfStock ? "#736B5E" : "#FFFFFF",
                      border: "none",
                      padding: "7px 13px",
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: outOfStock ? "not-allowed" : "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <ShoppingCart size={13} strokeWidth={2.2} />
                    <span>{outOfStock ? "Sold Out" : "Add"}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
