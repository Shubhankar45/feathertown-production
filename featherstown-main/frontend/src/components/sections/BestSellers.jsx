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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/accessories?limit=8")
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
          setProducts(enriched.slice(0, 8));
        }
      })
      .catch((err) => console.error("Failed to load best sellers:", err))
      .finally(() => setLoading(false));
  }, []);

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
        padding: "clamp(24px, 3vw, 38px) clamp(10px, 1.4vw, 20px)",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        background: "#FFFFFF",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
    >
      {/* Section Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: "clamp(16px, 2vw, 24px)",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "clamp(19px, 1.9vw, 24px)",
              fontWeight: 800,
              color: "#152B17",
              letterSpacing: "-0.02em",
              margin: "0 0 3px 0",
            }}
          >
            Best Selling Pet Supplies
          </h2>
          <p style={{ fontSize: 13, color: "#736B5E", margin: 0 }}>
            Top-rated food, cages, perches &amp; toys loved by pet parents across India.
          </p>
        </div>

        <Link
          to="/accessories"
          className="t-btn-press"
          style={{
            fontSize: 13.5,
            fontWeight: 800,
            color: "#1B3B22",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "#FAF8F5",
            border: "1px solid #E2DDD3",
            padding: "9px 18px",
            borderRadius: 999,
          }}
        >
          <span>Shop All Products</span>
          <ArrowRight size={15} strokeWidth={2.4} />
        </Link>
      </div>

      {/* Responsive E-Com Grid (2-col mobile, 4-5 col full-width desktop) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, clamp(138px, 20vw, 255px)), 1fr))",
          gap: "clamp(8px, 1.3vw, 16px)",
        }}
      >
        {products.map((prod) => {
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
              className="group"
              style={{
                background: "#FAF8F5",
                borderRadius: 16,
                border: "1px solid #E2DDD3",
                padding: 12,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#1B3B22";
                e.currentTarget.style.boxShadow = "0 10px 26px rgba(27, 59, 34, 0.08)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E2DDD3";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Product Image Link */}
              <Link
                to={`/accessories/${prod.slug || prodId}`}
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "4 / 3",
                  background: "#FFFFFF",
                  borderRadius: 12,
                  overflow: "hidden",
                  marginBottom: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid #EFECE4",
                  textDecoration: "none",
                }}
              >
                {prod.badge && (
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      zIndex: 2,
                      background: "#1B3B22",
                      color: "#FFFFFF",
                      fontSize: 10,
                      fontWeight: 800,
                      padding: "3px 9px",
                      borderRadius: 999,
                      letterSpacing: "0.02em",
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
                )}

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

              {/* Category & Stock */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 5,
                }}
              >
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: "#1B3B22",
                  }}
                >
                  {prod.category || "Pet Care"}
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

              {/* Title */}
              <Link
                to={`/accessories/${prod.slug || prodId}`}
                style={{
                  textDecoration: "none",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#152B17",
                  lineHeight: 1.32,
                  marginBottom: 6,
                  minHeight: 36,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {prod.name}
              </Link>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 2, color: "#1B3B22" }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={11.5} fill="#1B3B22" strokeWidth={0} />
                  ))}
                </div>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "#152B17" }}>{prod.rating}</span>
                <span style={{ fontSize: 10.5, color: "#736B5E" }}>({prod.reviewsCount})</span>
              </div>

              {/* Price & Add to Cart Row */}
              <div style={{ marginTop: "auto" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#152B17", letterSpacing: "-0.015em" }}>
                    ₹{Number(prod.price).toLocaleString("en-IN")}
                  </span>
                  {mrpVal && mrpVal > prod.price && (
                    <span style={{ fontSize: 11.5, color: "#736B5E", textDecoration: "line-through" }}>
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
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        updateQuantity(prodId, inCart.quantity - 1);
                      }}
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
                    <span style={{ fontSize: 13, fontWeight: 800 }}>
                      {inCart.quantity} in Cart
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
                    disabled={outOfStock || loading && products.length === 0}
                    onClick={(e) => handleAddToCart(prod, e)}
                    className="t-btn-press"
                    style={{
                      width: "100%",
                      background: outOfStock ? "#E2DDD3" : "#D9381E",
                      color: outOfStock ? "#736B5E" : "#FFFFFF",
                      border: "none",
                      padding: "10px 14px",
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 800,
                      cursor: outOfStock ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 7,
                      boxShadow: outOfStock ? "none" : "0 3px 10px rgba(217, 56, 30, 0.24)",
                    }}
                  >
                    <ShoppingCart size={15} strokeWidth={2.3} />
                    <span>{outOfStock ? "Out of Stock" : "Add to Cart"}</span>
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
