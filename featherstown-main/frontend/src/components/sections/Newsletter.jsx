/* ═══════════════════════════════════════════════════════════════
   Feathers Town — Newsletter Strip
   /components/sections/Newsletter.jsx

   Directly modeled on the reference design:
   - "Join Our Flock!" bold centered header
   - Clean subtitle
   - Inline pill input with Tomato Red (#D9381E) "Subscribe" button
   - Cute companion bird photo accents on sides
   - Spam-protected & validation integrated
═══════════════════════════════════════════════════════════════ */
import { useState, useCallback, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "../ui/Toast";
import { isValidEmail, checkBotSubmission } from "../../utils/validation";
import { trackEvent } from "../../utils/analytics";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const formMountTime = useRef(Date.now());

  const handleSubscribe = useCallback(
    async (e) => {
      e.preventDefault();

      const botCheck = checkBotSubmission(honeypot, formMountTime.current, 800);
      if (botCheck.isBot) {
        setDone(true);
        return;
      }

      if (!isValidEmail(email)) {
        toast.warn("Please enter a valid email address (e.g. name@example.com)");
        return;
      }

      setLoading(true);
      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim().toLowerCase(), hp: honeypot }),
        });
        const data = await res.json();
        if (res.ok) {
          setDone(true);
          setEmail("");
          trackEvent("newsletter_subscribe", { method: "home_banner" });
          toast.success(data.msg || "Welcome to the FeatherTown family!");
        } else {
          toast.error(data.msg || "Something went wrong. Please try again.");
        }
      } catch {
        toast.error("Could not reach the server. Please check your connection.");
      } finally {
        setLoading(false);
      }
    },
    [email, honeypot]
  );

  return (
    <section
      style={{
        padding: "clamp(32px, 4vw, 52px) clamp(10px, 1.4vw, 20px)",
        width: "100%",
        maxWidth: "100%",
        margin: "0 auto",
        background: "#152B17",
        color: "#FAF8F5",
        fontFamily: "Outfit, system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Newsletter Subscription"
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1180,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "clamp(20px, 3.5vw, 40px)",
          position: "relative",
        }}
      >
        {/* Left Copy */}
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <h2
            style={{
              fontSize: "clamp(20px, 2.2vw, 26px)",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              margin: "0 0 6px 0",
            }}
          >
            Get 10% Off Your First Order
          </h2>
          <p
            style={{
              fontSize: 13.5,
              color: "#D3DED5",
              margin: 0,
              lineHeight: 1.5,
              maxWidth: 460,
            }}
          >
            Join the FeatherTown club for member pricing, seasonal bird care guides, and early access to newly weaned companions.
          </p>
        </div>

        {/* Right Form */}
        <div style={{ flex: "1 1 320px", maxWidth: 480, width: "100%" }}>
          {done ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                color: "#FFFFFF",
                padding: "12px 20px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 13.5,
              }}
            >
              <CheckCircle2 size={18} strokeWidth={2.2} color="#8CE0A0" />
              <span>You&apos;re in the flock! Thank you for subscribing.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                alignItems: "center",
                background: "#FFFFFF",
                borderRadius: 999,
                padding: "4px 4px 4px 18px",
                width: "100%",
              }}
            >
              {/* Bot Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0 }}
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontSize: 14,
                  color: "#152B17",
                  width: "100%",
                }}
              />

              <button
                type="submit"
                disabled={loading}
                className="t-btn-press"
                style={{
                  background: "#D9381E",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "10px 24px",
                  borderRadius: 999,
                  fontSize: 13.5,
                  fontWeight: 800,
                  cursor: loading ? "not-allowed" : "pointer",
                  whiteSpace: "nowrap",
                  boxShadow: "0 2px 8px rgba(217, 56, 30, 0.25)",
                  transition: "background 0.15s ease",
                }}
              >
                {loading ? "Joining..." : "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
