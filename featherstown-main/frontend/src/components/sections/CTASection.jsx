/* ═══════════════════════════════════════════════════
   CTA — closing "talk to us" call to action
═══════════════════════════════════════════════════ */
import { Leaf, WAIco } from "../ui/Icons";
import { useSettings } from "../../context/SettingsContext";

export default function CTASection() {
  const { settings } = useSettings();
  const wa = (settings?.whatsapp || "919556747518").replace(/\D/g, "");

  return (
    <section className="sp" style={{ position: "relative", overflow: "hidden", textAlign: "center", background: "var(--j1)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 55% 65% at 50% 50%,rgba(22,163,74,.09) 0%,transparent 65%)", pointerEvents: "none" }} />
      <Leaf style={{ width: 190, top: "-9%", left: "-2%", transform: "rotate(-14deg)" }} />
      <Leaf style={{ width: 150, bottom: "-8%", right: "-2%", transform: "rotate(20deg)" }} />
      <div className="rv" style={{ position: "relative", zIndex: 1 }}>
        <span className="stag">Get in Touch</span>
        <h2 style={{ fontFamily: "Outfit, system-ui, sans-serif", fontSize: "clamp(20px, 2.2vw, 26px)", fontWeight: 800, color: "var(--cream)", margin: "8px 0 10px", lineHeight: 1.15 }}>
          Need Help Choosing the<br /><span style={{ color: "var(--leaf)", fontStyle: "italic" }}>Right Bird?</span>
        </h2>
        <p style={{ color: "var(--fog)", fontSize: 14.5, maxWidth: 400, margin: "0 auto 34px", lineHeight: 1.85 }}>
          Contact us for expert guidance, best deals, and personalised recommendations for your home.
        </p>
        <a href={`https://wa.me/${wa}`} className="btn-j" style={{ fontSize: 15, padding: "15px 42px" }}><WAIco size={16} /> Chat on WhatsApp</a>
      </div>
    </section>
  );
}
