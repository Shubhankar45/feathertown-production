import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useAccessories } from "../../context/AccessoriesContext";

export default function PromoBanners() {
  const { settings } = useSettings();
  const { items } = useAccessories();

  const banner1 = settings?.promoBanners?.[0] || {};
  const banner2 = settings?.promoBanners?.[1] || {};

  const b1Title =
    !banner1.title || /save more/i.test(banner1.title)
      ? "Play More, Chirp More"
      : banner1.title;
  const b1Subtitle =
    !banner1.subtitle || /up to 20% off starter cages/i.test(banner1.subtitle)
      ? "Save up to 25% on natural wood chew toys, swings & foraging puzzles."
      : banner1.subtitle;
  const b1Btn = (banner1.buttonText || "Shop Toys").replace(/\s*→\s*$/, "");
  const b1Link = banner1.link === "/accessories?category=Bundles" ? "/accessories?category=Toys" : banner1.link || "/accessories?category=Toys";
  const b1Img =
    banner1.image && !banner1.image.includes("crop-")
      ? banner1.image
      : "/assets/products/foraging-toy.jpg";

  const b2Title =
    !banner2.title || /treats they'll love/i.test(banner2.title)
      ? "Healthy Food, Happy Pets"
      : banner2.title;
  const b2Subtitle =
    !banner2.subtitle || /handmade organic foraging/i.test(banner2.subtitle)
      ? "Shop vet-recommended fruity seed blends, calcium blocks & wellness essentials."
      : banner2.subtitle;
  const b2Btn = (banner2.buttonText || "Shop Food & Care").replace(/\s*→\s*$/, "");
  const b2Link = banner2.link || "/accessories?category=Food";
  const b2Img =
    banner2.image && !banner2.image.includes("crop-")
      ? banner2.image
      : "/assets/products/seed-blend.jpg";

  const hasProductsFor = (link) => {
    const url = new URL(link, 'https://feathertown.online');
    const category = url.searchParams.get('category');
    return items.some((item) => !category || item.category?.toLowerCase() === category.toLowerCase());
  };
  const showBanner1 = banner1.active !== false && hasProductsFor(b1Link);
  const showBanner2 = banner2.active !== false && hasProductsFor(b2Link);
  if (!showBanner1 && !showBanner2) return null;

  return (
    <section
      style={{
        padding: "clamp(18px, 2.4vw, 30px) clamp(10px, 1.4vw, 20px)",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        background: "#FAF8F5",
        fontFamily: "Outfit, system-ui, sans-serif",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
          gap: "clamp(12px, 1.4vw, 18px)",
          width: "100%",
        }}
      >
        {/* Banner 1: Play & Toys (Warm Peach) */}
        {showBanner1 && (
          <div
            className="t-hover-lift group"
            style={{
              background: "#FCEFEA",
              borderRadius: 14,
              padding: "clamp(18px, 2.2vw, 26px) clamp(18px, 2.4vw, 30px)",
              border: "1px solid #F5D0C5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "clamp(16px, 2vw, 28px)",
              position: "relative",
              overflow: "hidden",
              minHeight: 190,
            }}
          >
            <div style={{ flex: 1, minWidth: 0, zIndex: 2 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 10.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#D9381E",
                  background: "rgba(255, 255, 255, 0.72)",
                  border: "1px solid #F5D0C5",
                  padding: "3px 10px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                {banner1.tag || "TOYS & ENRICHMENT"}
              </span>
              <h3
                style={{
                  fontFamily: "Outfit, system-ui, sans-serif",
                  fontSize: "clamp(18px, 1.8vw, 23px)",
                  fontWeight: 800,
                  color: "#D9381E",
                  lineHeight: 1.15,
                  margin: "0 0 6px 0",
                  letterSpacing: "-0.02em",
                }}
              >
                {b1Title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.48,
                  color: "#5A5348",
                  margin: "0 0 16px 0",
                  maxWidth: 390,
                }}
              >
                {b1Subtitle}
              </p>
              <Link
                to={b1Link}
                className="t-btn-press"
                style={{
                  background: "#D9381E",
                  color: "#FFFFFF",
                  fontSize: 12.5,
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "9px 18px",
                  borderRadius: 999,
                  boxShadow: "0 4px 12px rgba(217, 56, 30, 0.24)",
                }}
              >
                <span>{b1Btn}</span>
                <ArrowRight size={14} strokeWidth={2.4} />
              </Link>
            </div>

            <div
              style={{
                width: "clamp(104px, 15vw, 195px)",
                aspectRatio: "1 / 1",
                borderRadius: 16,
                overflow: "hidden",
                background: "#FFFFFF",
                border: "1px solid #F5D0C5",
                flexShrink: 0,
                padding: 8,
                boxShadow: "0 6px 18px rgba(217, 56, 30, 0.08)",
              }}
            >
              <img
                src={b1Img}
                alt={b1Title}
                className="group-hover:scale-105"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  transition: "transform 0.35s ease",
                }}
              />
            </div>
          </div>
        )}

        {/* Banner 2: Daily Food & Nutrition (Soft Mint) */}
        {showBanner2 && (
          <div
            className="t-hover-lift group"
            style={{
              background: "#EAF2EC",
              borderRadius: 14,
              padding: "clamp(18px, 2.2vw, 26px) clamp(18px, 2.4vw, 30px)",
              border: "1px solid #CCE0D0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "clamp(16px, 2vw, 28px)",
              position: "relative",
              overflow: "hidden",
              minHeight: 190,
            }}
          >
            <div style={{ flex: 1, minWidth: 0, zIndex: 2 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 10.5,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#1B3B22",
                  background: "rgba(255, 255, 255, 0.78)",
                  border: "1px solid #CCE0D0",
                  padding: "3px 10px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                {banner2.tag || "FOOD & WELLNESS"}
              </span>
              <h3
                style={{
                  fontFamily: "Outfit, system-ui, sans-serif",
                  fontSize: "clamp(18px, 1.8vw, 23px)",
                  fontWeight: 800,
                  color: "#1B3B22",
                  lineHeight: 1.15,
                  margin: "0 0 6px 0",
                  letterSpacing: "-0.02em",
                }}
              >
                {b2Title}
              </h3>
              <p
                style={{
                  fontSize: 13,
                  lineHeight: 1.48,
                  color: "#5A5348",
                  margin: "0 0 16px 0",
                  maxWidth: 390,
                }}
              >
                {b2Subtitle}
              </p>
              <Link
                to={b2Link}
                className="t-btn-press"
                style={{
                  background: "#1B3B22",
                  color: "#FFFFFF",
                  fontSize: 12.5,
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "9px 18px",
                  borderRadius: 999,
                  boxShadow: "0 4px 12px rgba(27, 59, 34, 0.2)",
                }}
              >
                <span>{b2Btn}</span>
                <ArrowRight size={14} strokeWidth={2.4} />
              </Link>
            </div>

            <div
              style={{
                width: "clamp(104px, 15vw, 195px)",
                aspectRatio: "1 / 1",
                borderRadius: 16,
                overflow: "hidden",
                background: "#FFFFFF",
                border: "1px solid #CCE0D0",
                flexShrink: 0,
                padding: 8,
                boxShadow: "0 6px 18px rgba(27, 59, 34, 0.08)",
              }}
            >
              <img
                src={b2Img}
                alt={b2Title}
                className="group-hover:scale-105"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  transition: "transform 0.35s ease",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
