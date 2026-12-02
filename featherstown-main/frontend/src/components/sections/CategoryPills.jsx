import { Link } from "react-router-dom";
import {
  Wheat,
  Feather,
  Sparkles,
  Puzzle,
  Home,
  Layers,
  Droplets,
  Stethoscope,
  Compass,
  ArrowRight,
} from "lucide-react";

const CATEGORIES = [
  {
    id: "food",
    name: "Food & Seeds",
    to: "/accessories?category=Food",
    icon: Wheat,
    bg: "#EAF2EC",
    color: "#1B3B22",
  },
  {
    id: "birds",
    name: "Pet Birds",
    to: "/birds",
    icon: Feather,
    bg: "#FDF2E9",
    color: "#D9381E",
  },
  {
    id: "treats",
    name: "Healthy Treats",
    to: "/accessories?category=Food",
    icon: Sparkles,
    bg: "#EAF2EC",
    color: "#1B3B22",
  },
  {
    id: "toys",
    name: "Toys & Play",
    to: "/accessories?category=Toys",
    icon: Puzzle,
    bg: "#FDF2E9",
    color: "#D9381E",
  },
  {
    id: "cages",
    name: "Cages & Homes",
    to: "/accessories?category=Cages",
    icon: Home,
    bg: "#EAF2EC",
    color: "#1B3B22",
  },
  {
    id: "perches",
    name: "Perches & Stands",
    to: "/accessories?category=Perches",
    icon: Layers,
    bg: "#FDF2E9",
    color: "#D9381E",
  },
  {
    id: "waterers",
    name: "Waterers & Bowls",
    to: "/accessories?category=Waterers",
    icon: Droplets,
    bg: "#EAF2EC",
    color: "#1B3B22",
  },
  {
    id: "health",
    name: "Health & Care",
    to: "/accessories?category=Health",
    icon: Stethoscope,
    bg: "#FDF2E9",
    color: "#D9381E",
  },
  {
    id: "quiz",
    name: "Pet Finder Quiz",
    to: "/quiz",
    icon: Compass,
    bg: "#EAF2EC",
    color: "#1B3B22",
    highlight: true,
  },
];

export default function CategoryPills() {
  return (
    <section
      style={{
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        padding: "clamp(18px, 2.4vw, 28px) clamp(10px, 1.4vw, 20px)",
        background: "#FAF8F5",
        borderTop: "1px solid #E2DDD3",
        borderBottom: "1px solid #E2DDD3",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
      aria-label="Shop by Category"
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "clamp(16px, 2.5vw, 24px)",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(20px, 2.2vw, 26px)",
            fontWeight: 800,
            color: "#152B17",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          Shop by Category
        </h2>

        <Link
          to="/accessories"
          className="t-btn-press"
          style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: "#1B3B22",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <span>All Departments</span>
          <ArrowRight size={15} strokeWidth={2.4} />
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "clamp(12px, 2.2vw, 28px)",
          overflowX: "auto",
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          paddingBottom: 4,
        }}
      >
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.id}
              to={cat.to}
              className="t-btn-press group"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textDecoration: "none",
                flexShrink: 0,
                minWidth: "clamp(76px, 9vw, 96px)",
                cursor: "pointer",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "clamp(60px, 6vw, 76px)",
                  height: "clamp(60px, 6vw, 76px)",
                  borderRadius: "50%",
                  background: cat.bg,
                  border: `1.5px solid ${cat.color === "#D9381E" ? "#F5D0C5" : "#CCE0D0"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: cat.color,
                  marginBottom: 10,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                  transition: "transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease",
                }}
                className="group-hover:scale-108 group-hover:shadow-md"
              >
                <Icon size={26} strokeWidth={2.2} />
              </div>

              <span
                style={{
                  fontSize: "clamp(12px, 1vw, 13px)",
                  fontWeight: 700,
                  color: cat.highlight ? "#D9381E" : "#152B17",
                  lineHeight: 1.25,
                  maxWidth: 96,
                  display: "block",
                }}
              >
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
