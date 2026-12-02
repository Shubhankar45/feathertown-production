import { Link } from "react-router-dom";
import { ShieldCheck, HeartHandshake, MessageCircle, Stethoscope } from "lucide-react";
import PageBanner from "../components/PageBanner";
import SEOHead from "../components/SEOHead";
import { useSettings } from "../context/SettingsContext";
import heroImg from "../assets/hero.png";

export default function About() {
  const { settings } = useSettings();

  const tagline = settings?.aboutTagline || "Happy Pets, Happy Homes";
  const title = "India's Trusted Online Pet Shop for Birds & Supplies";
  const story =
    "FeatherTown started with a simple goal: to build an honest, caring pet shop where families can find healthy, hand-tamed pet birds alongside vet-recommended food, cages, perches, and enrichment toys.";
  const mission =
    "Every pet at FeatherTown is vet-checked, gently socialized, and paired with clear care guides and lifetime WhatsApp support so pet parenting feels joyful from day one.";

  return (
    <div style={{ background: "#F7F5F0", color: "#152B17", fontFamily: "Outfit, system-ui, sans-serif", minHeight: "100vh" }}>
      <SEOHead
        title="About FeatherTown Pet Shop | Healthy Pets & Supplies in India"
        description="Learn about FeatherTown Pet Shop: healthy hand-tamed companion birds, vet health checks, nutritious diets, spacious cages, and lifetime support across India."
      />

      <PageBanner
        eyebrow="Our Story"
        title="About"
        accent="FeatherTown Pet Shop"
        desc="Healthy hand-tamed pets, nutritious food, spacious cages, and friendly support — all in one pet shop."
      />

      <div style={{ width: "100%", maxWidth: "100%", margin: "0 auto", padding: "0 clamp(10px, 1.4vw, 20px) 80px" }}>
        {/* Story Section */}
        <div
          className="rv"
          style={{
            background: "#FFFFFF",
            borderRadius: 28,
            padding: "clamp(24px, 4vw, 48px) clamp(16px, 4vw, 36px)",
            border: "1px solid #E2DDD3",
            boxShadow: "0 2px 10px rgba(21, 43, 23, 0.04)",
            marginBottom: 40,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(24px, 4vw, 40px)",
            alignItems: "center",
          }}
        >
          <div className="rv-left">
            <span
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: 1.2,
                color: "#1B3B22",
                textTransform: "uppercase",
                background: "#E7EFE8",
                border: "1px solid #B8D4BA",
                padding: "4px 12px",
                borderRadius: 99,
                display: "inline-block",
                marginBottom: 14,
              }}
            >
              {tagline}
            </span>

            <h2
              style={{
                fontSize: "clamp(24px, 3.5vw, 36px)",
                fontWeight: 800,
                color: "#152B17",
                lineHeight: 1.2,
                marginBottom: 16,
              }}
            >
              {title}
            </h2>

            <p style={{ fontSize: 15, color: "#736B5E", lineHeight: 1.75, marginBottom: 14 }}>
              {story}
            </p>

            <p style={{ fontSize: 15, color: "#736B5E", lineHeight: 1.75, marginBottom: 20 }}>
              {mission}
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link
                to="/birds"
                className="ft-btn-hover"
                style={{
                  background: "#1B3B22",
                  color: "#FFFFFF",
                  padding: "12px 26px",
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(27, 59, 34, 0.25)",
                }}
              >
                Shop Pet Birds →
              </Link>
              <Link
                to="/contact"
                className="ft-btn-hover"
                style={{
                  background: "#FAF8F5",
                  color: "#152B17",
                  border: "1.5px solid #E2DDD3",
                  padding: "11px 24px",
                  borderRadius: 999,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="rv-right" style={{ display: "flex", justifyContent: "center" }}>
            <img
              src={heroImg}
              alt="FeatherTown aviary sanctuary companion bird"
              style={{
                width: "100%",
                maxWidth: 420,
                borderRadius: 22,
                objectFit: "cover",
                boxShadow: "0 10px 30px rgba(21, 43, 23, 0.08)",
              }}
            />
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <h3 style={{ fontSize: "clamp(22px, 3vw, 28px)", fontWeight: 800, color: "#152B17" }}>
              The Four FeatherTown Commitments
            </h3>
            <p style={{ fontSize: 14, color: "#736B5E", marginTop: 4 }}>
              How we protect bird welfare, owner education, and transparent pet parenting across India.
            </p>
          </div>

          <div
            className="rv-stagger"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: 20,
            }}
          >
            <div style={pillarCard}>
              <div style={pillarIcon}><Stethoscope size={26} color="#1B3B22" strokeWidth={2.2} /></div>
              <div style={pillarTitle}>1. Vet-Checked Pets</div>
              <div style={pillarText}>
                Every pet bird receives a full health screening and wellness check before joining your home.
              </div>
            </div>

            <div style={pillarCard}>
              <div style={pillarIcon}><ShieldCheck size={26} color="#1B3B22" strokeWidth={2.2} /></div>
              <div style={pillarTitle}>2. DNA &amp; Care Records</div>
              <div style={pillarText}>
                Verified DNA records and clear health documentation included so you shop with complete peace of mind.
              </div>
            </div>

            <div style={pillarCard}>
              <div style={pillarIcon}><HeartHandshake size={26} color="#1B3B22" strokeWidth={2.2} /></div>
              <div style={pillarTitle}>3. Hand-Tamed &amp; Friendly</div>
              <div style={pillarText}>
                Our birds are gently hand-fed and socialized with people so they bond easily with families and kids.
              </div>
            </div>

            <div style={pillarCard}>
              <div style={pillarIcon}><MessageCircle size={26} color="#1B3B22" strokeWidth={2.2} /></div>
              <div style={pillarTitle}>4. Lifetime Pet Care Help</div>
              <div style={pillarText}>
                Questions about feeding, cage setup, or taming? Message our pet specialists on WhatsApp anytime.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const pillarCard = {
  background: "#FFFFFF",
  borderRadius: 22,
  padding: "26px 22px",
  border: "1px solid #E2DDD3",
  boxShadow: "0 2px 10px rgba(21, 43, 23, 0.04)",
};

const pillarIcon = {
  width: 50,
  height: 50,
  borderRadius: 14,
  background: "#E7EFE8",
  border: "1px solid #B8D4BA",
  color: "#1B3B22",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 24,
  marginBottom: 14,
};

const pillarTitle = {
  fontSize: 16,
  fontWeight: 800,
  color: "#152B17",
  marginBottom: 6,
};

const pillarText = {
  fontSize: 13,
  color: "#736B5E",
  lineHeight: 1.6,
};
