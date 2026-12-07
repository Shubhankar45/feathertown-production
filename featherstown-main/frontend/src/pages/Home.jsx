import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useBirds } from "../context/BirdsContext";
import SEOHead from "../components/SEOHead";
import ModernHero from "../components/sections/ModernHero";
import CategoryPills from "../components/sections/CategoryPills";
import BestSellers from "../components/sections/BestSellers";
import PromoBanners from "../components/sections/PromoBanners";
import FeaturedBreeds from "../components/sections/FeaturedBreeds";
import Reviews from "../components/sections/Reviews";
import BirdQuiz from "../components/Quiz/BirdQuiz";
import TrustStrip from "../components/sections/TrustStrip";
import Newsletter from "../components/sections/Newsletter";
import ChatAssistant from "../components/ChatAssistant/ChatAssistant";

export default function Home() {
  const { birds } = useBirds();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/quiz" || location.pathname === "/find-your-bird" || location.hash === "#quiz") {
      const timer = setTimeout(() => {
        const el = document.getElementById("quiz");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  return (
    <div
      style={{
        background: "#FAF8F5",
        color: "#152B17",
        fontFamily: "Outfit, system-ui, sans-serif",
        minHeight: "100vh",
      }}
    >
      <SEOHead
        title="FeatherTown Pet Shop | Companion Pet Birds, Food, Cages & Toys Online"
        description="Shop India's favorite online pet shop for hand-tamed pet birds, wholesome seed blends, spacious cages, perches, and foraging toys with fast doorstep delivery."
      />

      {/* 1. Hero Section (Matches Reference: "Everything Your Bird Needs", "Shop Now →", 3 Trust Chips, Badge) */}
      <ModernHero />

      {/* 2. Circular Category Quick-Pills (Matches Reference: 9 Circular Pastel Pills) */}
      <CategoryPills />

      {/* 3. Best Selling Products (Matches Reference: 4-Column Grid with Circular Add-to-Cart Buttons) */}
      <BestSellers />

      {/* 4. Dual Promotional Split Banners (Matches Reference: Peach & Mint Dual Cards) */}
      <PromoBanners />

      {/* 5. Featured Companion Birds (Matches Reference Seasonal Collection: 4 Curated Photo Cards with Chevrons) */}
      <FeaturedBreeds />

      {/* 6. Customer Reviews & Ratings (Breakdown bar, filter tabs, helpful voting, write review modal) */}
      <Reviews />

      {/* 7. Which Bird Suits You? Quiz (Cleanly integrated avian compatibility matchmaker) */}
      <div
        id="quiz"
        style={{
          background: "#FAF8F5",
          borderTop: "1px solid #E2DDD3",
          padding: "clamp(20px, 2.6vw, 32px) clamp(10px, 1.4vw, 20px)",
        }}
      >
        <BirdQuiz parrots={birds} />
      </div>

      {/* 8. Value Proposition Trust Strip (Matches Reference: 4 Horizontal Trust Cards) */}
      <TrustStrip />

      {/* 9. Newsletter Strip (Matches Reference: "Join Our Flock!", Inline Input + Subscribe Button) */}
      <Newsletter />

      {/* Avian Care AI Assistant */}
      <ChatAssistant parrots={birds} />
    </div>
  );
}
