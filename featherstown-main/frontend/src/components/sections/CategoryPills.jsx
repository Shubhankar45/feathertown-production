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
        padding: "clamp(16px, 2vw, 24px) clamp(10px, 1.4vw, 20px)",
        background: "#FAF8F5",
        borderTop: "1px solid #E2DDD3",
        borderBottom: "1px solid #E2DDD3",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
      aria-label="Shop by Category"
    >
      <style>{`
        .ft-cat-grid {
          display: grid;
          grid-template-columns: repeat(9, minmax(0, 1fr));
          gap: 8px;
        }
        .ft-cat-card {
          display: flex;
          align-items: center;
          gap: 9px;
          background: #FFFFFF;
          border: 1px solid #E5E0D8;
          border-radius: 12px;
          padding: 8px 10px;
          text-decoration: none;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease, box-shadow 0.22s ease;
          min-width: 0;
        }
        .ft-cat-card:hover {
          transform: translateY(-2px);
          border-color: #1B3B22;
          box-shadow: 0 6px 16px rgba(21, 43, 23, 0.07);
        }
        @media (max-width: 1240px) {
          .ft-cat-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 639px) {
          .ft-cat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
        }
        @media (max-width: 420px) {
          .ft-cat-card {
            padding: 7px 8px;
            gap: 7px;
          }
          .ft-cat-icon {
            width: 30px !important;
            height: 30px !important;
          }
          .ft-cat-label {
            font-size: 11.5px !important;
          }
        }
      `}</style>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(17px, 1.7vw, 21px)",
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
            fontSize: 12.5,
            fontWeight: 700,
            color: "#1B3B22",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span>All Departments</span>
          <ArrowRight size={14} strokeWidth={2.4} />
        </Link>
      </div>

      <div className="ft-cat-grid">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link key={cat.id} to={cat.to} className="ft-cat-card t-btn-press">
              <div
                className="ft-cat-icon"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: cat.bg,
                  border: `1px solid ${cat.color === "#D9381E" ? "#F5D0C5" : "#CCE0D0"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: cat.color,
                  flexShrink: 0,
                }}
              >
                <Icon size={17} strokeWidth={2.2} />
              </div>

              <span
                className="ft-cat-label"
                style={{
                  fontSize: "12.5px",
                  fontWeight: 700,
                  color: cat.highlight ? "#D9381E" : "#152B17",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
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
