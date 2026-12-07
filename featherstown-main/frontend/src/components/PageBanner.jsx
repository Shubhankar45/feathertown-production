import { Link } from "react-router-dom";
import { Sparkles, ChevronRight } from "lucide-react";

export default function PageBanner({ eyebrow, title, accent, desc }) {
  return (
    <section
      style={{
        background: "#FAF8F5",
        padding: "clamp(14px, 1.6vw, 20px) clamp(10px, 1.4vw, 20px)",
        borderBottom: "1px solid #E2DDD3",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "100%",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px 20px",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 11.5,
              color: "#736B5E",
              marginBottom: 4,
              fontWeight: 600,
            }}
          >
            <Link to="/" style={{ color: "#1B3B22", textDecoration: "none", fontWeight: 700 }}>
              Home
            </Link>
            <ChevronRight size={12} strokeWidth={2.2} style={{ opacity: 0.55 }} />
            <span style={{ color: "#152B17", fontWeight: 700 }}>{eyebrow}</span>
          </div>

          <h1
            style={{
              fontFamily: "Outfit, system-ui, sans-serif",
              fontSize: "clamp(19px, 1.9vw, 25px)",
              fontWeight: 800,
              color: "#152B17",
              lineHeight: 1.15,
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            {title} {accent && <span style={{ color: "#1B3B22" }}>{accent}</span>}
          </h1>

          {desc && (
            <p
              style={{
                fontSize: 12.5,
                color: "#6B655B",
                lineHeight: 1.45,
                maxWidth: 680,
                margin: "4px 0 0 0",
              }}
            >
              {desc}
            </p>
          )}
        </div>

        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            background: "#E7EFE8",
            border: "1px solid #B8D4BA",
            color: "#1B3B22",
            fontSize: 10.5,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            padding: "4px 12px",
            borderRadius: 999,
            flexShrink: 0,
          }}
        >
          <Sparkles size={11} strokeWidth={2.2} />
          <span>{eyebrow}</span>
        </span>
      </div>
    </section>
  );
}
