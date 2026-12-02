import { useBirds } from "../context/BirdsContext";
import PageBanner from "../components/PageBanner";
import SEOHead from "../components/SEOHead";
import BirdsShowcase from "../components/sections/BirdsShowcase";

export default function BirdsPage() {
  const { birds } = useBirds();

  return (
    <div style={{ background: "#F7F5F0", color: "#152B17", fontFamily: "Outfit, system-ui, sans-serif", minHeight: "100vh" }}>
      <SEOHead
        title="Shop Live Pet Birds & Parrots | FeatherTown Pet Shop"
        description="Shop healthy, hand-tamed pet birds including Sun Conures, Cockatiels, Green-Cheek Conures, and African Greys with vet checks and safe delivery."
      />

      <PageBanner
        eyebrow="Live Pets"
        title="Shop Pet"
        accent="Birds & Parrots"
        desc="Healthy, hand-tamed, and vet-checked pet birds ready to join loving homes across India."
      />

      <div style={{ width: "100%", maxWidth: "100%", margin: "0 auto", padding: "0 clamp(10px, 1.4vw, 20px) 80px" }}>
        <BirdsShowcase parrots={birds} standalone />
      </div>
    </div>
  );
}
