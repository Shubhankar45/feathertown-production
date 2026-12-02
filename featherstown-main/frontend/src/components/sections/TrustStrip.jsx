import { Truck, ShieldCheck, RotateCcw, Heart } from "lucide-react";

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Free Pan-India Delivery",
    subtitle: "On all pet supply orders over ₹999",
  },
  {
    icon: ShieldCheck,
    title: "100% Secure Checkout",
    subtitle: "UPI, Cards, NetBanking & Cash on Delivery",
  },
  {
    icon: RotateCcw,
    title: "Easy 7-Day Returns",
    subtitle: "Plus 48-hour vet health guarantee on pets",
  },
  {
    icon: Heart,
    title: "10,000+ Happy Pet Parents",
    subtitle: "Trusted online pet shop across India",
  },
];

export default function TrustStrip() {
  return (
    <section
      style={{
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        padding: "clamp(20px, 2.5vw, 32px) clamp(10px, 1.4vw, 20px)",
        background: "#FAF8F5",
        borderTop: "1px solid #E2DDD3",
        borderBottom: "1px solid #E2DDD3",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
      aria-label="Pet Shop Guarantees"
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: "clamp(20px, 3vw, 32px)",
          alignItems: "center",
        }}
      >
        {VALUE_PROPS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  background: "#EAF2EC",
                  border: "1px solid #CCE0D0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1B3B22",
                  flexShrink: 0,
                }}
              >
                <Icon size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h4
                  style={{
                    fontSize: 14.5,
                    fontWeight: 800,
                    color: "#152B17",
                    margin: "0 0 2px 0",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: 12.5,
                    color: "#736B5E",
                    margin: 0,
                  }}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
