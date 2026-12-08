import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useBirds, resolveBirdImage } from "../../context/BirdsContext";
import sunCrop from "../../assets/birds/crop-sun-conure.jpg";
import cockatielCrop from "../../assets/birds/crop-cockatiel.jpg";
import greenCrop from "../../assets/birds/crop-green-cheek.jpg";
import greyCrop from "../../assets/birds/crop-african-grey.jpg";

const DEFAULT_FEATURED_BREEDS = [
  {
    id: "sun-conure",
    name: "Sun Conure",
    subtitle: "Playful, vibrant & affectionate",
    price: "₹18,000",
    image: sunCrop,
    link: "/birds",
  },
  {
    id: "cockatiel",
    name: "Cockatiel",
    subtitle: "Gentle whistler & easy to bond",
    price: "₹4,500",
    image: cockatielCrop,
    link: "/birds",
  },
  {
    id: "green-cheek",
    name: "Green-Cheek Conure",
    subtitle: "Quiet, compact & apartment friendly",
    price: "₹6,000",
    image: greenCrop,
    link: "/birds",
  },
  {
    id: "african-grey",
    name: "African Grey",
    subtitle: "Clever talker & lifelong companion",
    price: "₹55,000",
    image: greyCrop,
    link: "/birds",
  },
];

export default function FeaturedBreeds() {
  const { settings } = useSettings();
  const { birds } = useBirds();

  const title =
    !settings?.featuredBreedsTitle || /featured companion birds/i.test(settings.featuredBreedsTitle)
      ? "Popular Pet Birds"
      : settings.featuredBreedsTitle;

  const liveList =
    Array.isArray(birds) && birds.length > 0
      ? birds.slice(0, 4).map((b) => ({
          id: b.id || b._id,
          name: b.name,
          subtitle: b.behavior || b.description?.slice(0, 44) || "Friendly & hand-tamed",
          price:
            typeof b.price === "number"
              ? `₹${b.price.toLocaleString("en-IN")}`
              : b.price || "View Price",
          image: resolveBirdImage(b.image),
          link: `/breed/${b.id || b._id}`,
          available: (b.status || "available").toLowerCase() === "available",
        }))
      : null;

  const rawList =
    liveList ||
    (settings?.featuredBreeds && settings.featuredBreeds.length > 0
      ? settings.featuredBreeds
      : DEFAULT_FEATURED_BREEDS);

  const resolveImage = (item, idx) => {
    if (!item?.image) return DEFAULT_FEATURED_BREEDS[idx % 4]?.image || sunCrop;
    const img = item.image;
    if (img === "/assets/birds/crop-sun-conure.jpg") return sunCrop;
    if (img === "/assets/birds/crop-cockatiel.jpg") return cockatielCrop;
    if (img === "/assets/birds/crop-green-cheek.jpg") return greenCrop;
    if (img === "/assets/birds/crop-african-grey.jpg") return greyCrop;
    return img;
  };

  return (
    <section
      style={{
        padding: "clamp(24px, 3vw, 38px) clamp(10px, 1.4vw, 20px)",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        background: "#FAF8F5",
        fontFamily: "Outfit, system-ui, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 12,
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
            {title}
          </h2>
          <p style={{ fontSize: 13.5, color: "#736B5E", margin: 0 }}>
            Hand-tamed, vet-checked companion birds ready to join loving homes.
          </p>
        </div>

        <Link
          to="/birds"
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
            padding: "7px 15px",
            borderRadius: 999,
          }}
        >
          <span>Explore All Birds</span>
          <ArrowRight size={14} strokeWidth={2.2} />
        </Link>
      </div>

      {/* 4-Card Responsive Pet Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
          gap: "clamp(12px, 1.4vw, 18px)",
          width: "100%",
        }}
      >
        {rawList.map((breed, idx) => {
          const imgSrc = resolveImage(breed, idx);
          const fallback = DEFAULT_FEATURED_BREEDS[idx % 4]?.image || sunCrop;
          const isStudioCutout = /cinnamon/i.test(breed.name || "") || /cinnamon/i.test(imgSrc || "");

          return (
            <Link
              key={breed.id || breed.name || idx}
              to={breed.link || "/birds"}
              className="t-hover-lift group"
              style={{
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
                background: "#FFFFFF",
                borderRadius: 14,
                overflow: "hidden",
                border: "1px solid #E2DDD3",
              }}
            >
              {/* Clean Photo Viewport (Status dot only, zero price sticker overlay) */}
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4 / 4",
                  background: isStudioCutout
                    ? "linear-gradient(155deg, #F4F1EA 0%, #E7E3D7 100%)"
                    : "#FAF8F5",
                  overflow: "hidden",
                  position: "relative",
                  padding: isStudioCutout ? "14px 10px 0" : 0,
                  boxSizing: "border-box",
                }}
              >
                <img
                  src={imgSrc}
                  alt={breed.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallback;
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: isStudioCutout ? "contain" : "cover",
                    objectPosition: isStudioCutout ? "center bottom" : "center top",
                    mixBlendMode: isStudioCutout ? "multiply" : "normal",
                    display: "block",
                    transition: "transform 0.4s ease",
                  }}
                  className="group-hover:scale-105"
                />

                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background: "rgba(255, 255, 255, 0.94)",
                    color: breed.available === false ? "#D9381E" : "#1B3B22",
                    border: "1px solid #E2DDD3",
                    fontSize: 10.5,
                    fontWeight: 700,
                    padding: "3px 9px",
                    borderRadius: 999,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: breed.available === false ? "#D9381E" : "#228B4E",
                    }}
                  />
                  {breed.available === false ? "Waitlist" : "Available"}
                </span>
              </div>

              {/* Architectural Footer Metadata */}
              <div
                style={{
                  padding: "13px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  background: "#FFFFFF",
                  borderTop: "1px solid #EFECE4",
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#152B17",
                      letterSpacing: "-0.01em",
                      minWidth: 0,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {breed.name}
                  </div>
                  {breed.price && (
                    <span className="t-nums" style={{ fontSize: 14, fontWeight: 800, color: "#D9381E", flexShrink: 0 }}>
                      {breed.price}
                    </span>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#736B5E",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {breed.subtitle}
                  </span>
                  <ChevronRight size={15} strokeWidth={2.2} color="#1B3B22" style={{ flexShrink: 0 }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
