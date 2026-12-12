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
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { useAccessories } from "../../context/AccessoriesContext";
import { useBirds } from "../../context/BirdsContext";

const CATEGORY_STYLES = {
  food: { name: "Food & Seeds", icon: Wheat },
  treats: { name: "Healthy Treats", icon: Sparkles },
  toys: { name: "Toys & Play", icon: Puzzle },
  cages: { name: "Cages & Homes", icon: Home },
  perches: { name: "Perches & Stands", icon: Layers },
  waterers: { name: "Waterers & Bowls", icon: Droplets },
  health: { name: "Health & Care", icon: Stethoscope },
};

export default function CategoryPills() {
  const { items, error: accessoriesError } = useAccessories();
  const { birds, error: birdsError } = useBirds();
  const departments = new Map();
  if (!accessoriesError) {
    for (const item of items) {
      const category = typeof item.category === "string" ? item.category.trim() : "";
      if (category) departments.set(category.toLowerCase(), category);
    }
  }
  const categories = Array.from(departments, ([id, category], index) => ({
    id: `accessories-${id}`,
    name: CATEGORY_STYLES[id]?.name || category,
    icon: CATEGORY_STYLES[id]?.icon || ShoppingBag,
    to: `/accessories?category=${encodeURIComponent(category)}`,
    bg: index % 2 === 0 ? "#EAF2EC" : "#FDF2E9",
    color: index % 2 === 0 ? "#1B3B22" : "#D9381E",
  }));
  if (!birdsError && birds.length > 0) {
    categories.splice(Math.min(1, categories.length), 0, {
      id: "birds",
      name: "Pet Birds",
      to: "/birds",
      icon: Feather,
      bg: "#FDF2E9",
      color: "#D9381E",
    });
  }
  if (categories.length === 0) return null;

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
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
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
          to={departments.size > 0 ? "/accessories" : "/birds"}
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
        {categories.map((cat) => {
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
