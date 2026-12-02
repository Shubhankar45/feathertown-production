import PageBanner from "../components/PageBanner";
import SEOHead from "../components/SEOHead";
import Reviews from "../components/sections/Reviews";

export default function ReviewsPage() {
  return (
    <div style={{ background: "#FAF8F5", color: "#152B17", fontFamily: "Outfit, system-ui, sans-serif", minHeight: "100vh" }}>
      <SEOHead
        title="Customer Reviews | FeatherTown Pet Shop"
        description="Read verified ratings and reviews from thousands of pet parents who shopped pet birds, food, cages, and toys at FeatherTown."
      />

      <PageBanner
        eyebrow="Customer Reviews"
        title="What Pet Parents"
        accent="Say"
        desc="Verified reviews from families who shopped FeatherTown pet birds, food, cages, and accessories."
      />

      <Reviews standalone />
    </div>
  );
}
