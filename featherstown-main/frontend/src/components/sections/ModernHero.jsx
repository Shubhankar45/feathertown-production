import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Star, Feather } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import heroBirdsCompanion from "../../assets/hero-birds-companion.jpg";

export default function ModernHero() {
  const { settings } = useSettings();

  const heroImageSrc =
    settings?.heroImage && settings.heroImage.trim()
      ? settings.heroImage.trim()
      : heroBirdsCompanion;

  const isLegacyTitle =
    !settings?.heroTitle ||
    /hand-reared|avian aviary/i.test(settings.heroTitle);

  const title = isLegacyTitle
    ? "Everything Your Pet Bird Needs, Delivered."
    : settings.heroTitle;

  const subtitle =
    !settings?.heroSubtitle || /ethically bred|dna-sexed/i.test(settings.heroSubtitle)
      ? "Shop hand-tamed pet birds, wholesome seed blends, spacious cages, and fun toys — all vet-checked and shipped safely to your door."
      : settings.heroSubtitle;

  const ctaText =
    !settings?.heroCtaText || /browse parrots/i.test(settings.heroCtaText)
      ? "Shop Pet Supplies"
      : settings.heroCtaText;
  const ctaLink = settings?.heroCtaLink === "/birds" ? "/accessories" : settings?.heroCtaLink || "/accessories";

  const secondaryCtaText =
    !settings?.heroSecondaryCtaText || /explore cages/i.test(settings.heroSecondaryCtaText)
      ? "Shop Live Pet Birds"
      : settings.heroSecondaryCtaText;
  const secondaryCtaLink =
    settings?.heroSecondaryCtaLink === "/accessories" ? "/birds" : settings?.heroSecondaryCtaLink || "/birds";

  const trust1 = "Free Delivery ₹999+";
  const trust2 = "Vet-Checked Pets";
  const trust3 = "Easy 7-Day Returns";

  return (
    <section
      style={{
        position: "relative",
        background: "#FAF8F5",
        color: "#152B17",
        width: "100%",
        paddingTop: "clamp(24px, 3.5vw, 48px)",
        paddingBottom: "clamp(32px, 4.5vw, 60px)",
        fontFamily: "Outfit, system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "100%",
          padding: "0 clamp(20px, 4.5vw, 64px)",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "clamp(28px, 4.5vw, 64px)",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left Column: Shop Headline, Rating & Conversion CTAs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 640,
              width: "100%",
            }}
          >
            {/* Shop Social Proof Bar */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#FFFFFF",
                border: "1px solid #E2DDD3",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                color: "#152B17",
                width: "fit-content",
                marginBottom: "clamp(14px, 2vw, 20px)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 2, color: "#D9381E" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="#D9381E" strokeWidth={0} />
                ))}
              </span>
              <span>4.9/5 Rated Pet Shop</span>
              <span style={{ color: "#CBD5E1" }}>|</span>
              <span style={{ color: "#1B3B22", fontWeight: 800 }}>10,000+ Happy Pet Parents</span>
            </div>

            {/* Master Headline */}
            <h1
              style={{
                fontSize: "clamp(34px, 4.5vw, 58px)",
                fontWeight: 900,
                lineHeight: 1.07,
                letterSpacing: "-0.03em",
                color: "#152B17",
                margin: "0 0 16px 0",
              }}
            >
              {title}
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "clamp(15px, 1.25vw, 17.5px)",
                lineHeight: 1.6,
                color: "#5A5348",
                margin: "0 0 28px 0",
                maxWidth: 560,
              }}
            >
              {subtitle}
            </p>

            {/* Primary Shop Action Buttons */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                flexWrap: "wrap",
                marginBottom: "clamp(24px, 3.5vw, 34px)",
              }}
            >
              <Link
                to={ctaLink}
                className="t-hover-lift t-btn-press"
                style={{
                  background: "#D9381E",
                  color: "#FFFFFF",
                  padding: "15px 34px",
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 800,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  boxShadow: "0 6px 20px rgba(217, 56, 30, 0.28)",
                }}
              >
                <span>{ctaText}</span>
                <ArrowRight size={17} strokeWidth={2.4} />
              </Link>

              <Link
                to={secondaryCtaLink}
                className="t-hover-lift t-btn-press"
                style={{
                  background: "#FFFFFF",
                  color: "#1B3B22",
                  border: "1.5px solid #E2DDD3",
                  padding: "14px 28px",
                  borderRadius: 999,
                  fontSize: 14.5,
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                }}
              >
                <span>{secondaryCtaText}</span>
                <Feather size={15} strokeWidth={2.2} />
              </Link>
            </div>

            {/* 3 Shop Perks */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "clamp(14px, 2.4vw, 28px)",
                flexWrap: "wrap",
                paddingTop: 20,
                borderTop: "1px solid #E2DDD3",
              }}
            >
              {[
                { icon: Truck, label: trust1, bg: "#EAF2EC", fg: "#1B3B22" },
                { icon: ShieldCheck, label: trust2, bg: "#FDF2E9", fg: "#D9381E" },
                { icon: RotateCcw, label: trust3, bg: "#EAF2EC", fg: "#1B3B22" },
              ].map(({ icon: Icon, label, bg, fg }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      background: bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: fg,
                    }}
                  >
                    <Icon size={17} strokeWidth={2.3} />
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: "#152B17" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Storefront Photo Showcase */}
          <div style={{ position: "relative", width: "100%", margin: "0 auto" }}>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                minHeight: "clamp(300px, 38vw, 520px)",
                borderRadius: "clamp(20px, 2.2vw, 28px)",
                overflow: "hidden",
                border: "1px solid #E2DDD3",
                boxShadow: "0 20px 44px -10px rgba(27, 59, 34, 0.14)",
                background: "#FFFFFF",
              }}
            >
              <img
                src={heroImageSrc}
                alt="Healthy hand-tamed companion pet birds at FeatherTown Pet Shop"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = heroBirdsCompanion;
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 26%",
                  display: "block",
                }}
              />

              {/* Bottom-left Shop Quick Deal Card */}
              <Link
                to="/accessories?badge=Sale"
                className="t-btn-press"
                style={{
                  position: "absolute",
                  bottom: 16,
                  left: 16,
                  background: "rgba(255, 255, 255, 0.96)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid #E2DDD3",
                  borderRadius: 16,
                  padding: "10px 16px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  textDecoration: "none",
                  boxShadow: "0 8px 20px rgba(21, 43, 23, 0.14)",
                }}
              >
                <span
                  style={{
                    background: "#D9381E",
                    color: "#FFFFFF",
                    fontSize: 11,
                    fontWeight: 800,
                    padding: "4px 9px",
                    borderRadius: 999,
                  }}
                >
                  UP TO 30% OFF
                </span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#152B17" }}>
                    Cages, Food &amp; Starter Kits
                  </div>
                  <div style={{ fontSize: 11.5, color: "#5A5348", fontWeight: 600 }}>
                    Shop Daily Deals →
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
