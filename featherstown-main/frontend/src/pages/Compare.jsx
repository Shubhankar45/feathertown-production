import { useBirds } from "../context/BirdsContext";
import PageBanner from "../components/PageBanner";
import SEOHead from "../components/SEOHead";
import CompareSection from "../components/sections/CompareSection";

export default function ComparePage() {
  const { birds } = useBirds();

  return (
    <div style={{ background: "#F7F5F0", color: "#152B17", fontFamily: "Outfit, system-ui, sans-serif", minHeight: "100vh" }}>
      <SEOHead
        title="Compare Pet Birds Side-by-Side | FeatherTown Pet Shop"
        description="Compare Conures, Cockatiels, and African Greys on noise level, talking ability, lifespan, care level, and price."
      />

      <PageBanner
        eyebrow="Compare Pets"
        title="Compare"
        accent="Pet Birds"
        desc="Pick up to 3 pet birds to compare their noise level, talking ability, lifespan, and price side by side."
      />

      <div style={{ width: "100%", maxWidth: "100%", margin: "0 auto", padding: "0 clamp(10px, 1.4vw, 20px) 80px" }}>
        <CompareSection parrots={birds} standalone />
      </div>
    </div>
  );
}
