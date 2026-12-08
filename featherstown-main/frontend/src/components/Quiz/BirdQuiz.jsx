/* ═══════════════════════════════════════════════════════════════
   Feathers Town — Modern Clean Editorial Bird Recommendation Quiz
   /components/Quiz/BirdQuiz.jsx
   
   Design Style:
   - Bright warm cream & ivory canvas (#FAF8F5)
   - Cormorant Garamond serif headings with elegant italics
   - Deep forest (#1A3826) and warm stone (#44403C) palette
   - Clean architectural borders (#E7E3DC) & high-fashion layout
   - Zero side-margin blank space, responsive 2-column split
═══════════════════════════════════════════════════════════════ */
import { useState, useCallback, useMemo, useEffect } from "react";
import { CheckCircle2, Home, Volume2, Award, MessageCircle, Compass, ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { rankParrots } from "../../utils/recommendation";
import { useSettings } from "../../context/SettingsContext";
import { resolveBirdImage } from "../../context/BirdsContext";

/* ─── WhatsApp helper ────────────────────────────────────────── */
const getWALink = (birdName, waNum = "919556747518") => {
  const clean = (waNum || "919556747518").replace(/\D/g, "");
  const text = encodeURIComponent(
    `Hi FeatherTown Pet Shop! I took the Pet Finder Quiz and matched with the ${birdName}. Is this bird available right now?`
  );
  return `https://wa.me/${clean}?text=${text}`;
};

/* ─── Quiz steps definition ─────────────────────────────────── */
const STEPS = [
  {
    id: "budget",
    num: "01",
    question: "What's your pet budget?",
    subtitle: "We'll show healthy pet birds and starter setups within your price range.",
    type: "stacked",
    options: [
      { label: "Under ₹3,000", desc: "Sweet starter pet birds (Lovebirds, Budgies)", value: 3000 },
      { label: "₹3,000 – ₹8,000", desc: "Popular family favorites (Cockatiels, Conures)", value: 8000 },
      { label: "₹8,000 – ₹20,000", desc: "Colorful, hand-tamed exotic Conures", value: 20000 },
      { label: "₹20,000 – ₹50,000", desc: "Talking parrots & lifelong pets (African Grey)", value: 50000 },
      { label: "Any budget", desc: "Show me the best matches at any price", value: 999999 },
    ],
  },
  {
    id: "noise",
    num: "02",
    question: "How quiet should your pet be?",
    subtitle: "Helpful if you live in an apartment or prefer a peaceful home.",
    type: "grid",
    options: [
      { label: "Very quiet", desc: "Soft chirps & gentle sounds — apartment friendly", value: "Low" },
      { label: "Friendly chatter", desc: "Happy whistling, tunes & light talking", value: "Medium" },
      { label: "Playful & vocal", desc: "Lively calls, singing & fun mimicry", value: "High" },
    ],
  },
  {
    id: "experience",
    num: "03",
    question: "Have you owned a pet bird before?",
    subtitle: "We'll match you with a pet that's easy to bond with and care for.",
    type: "grid",
    options: [
      { label: "First-Time Owner", desc: "New to birds — looking for an easy, friendly pet", value: "Beginner" },
      { label: "Some Experience", desc: "Comfortable feeding, handling & basic training", value: "Intermediate" },
      { label: "Experienced Pet Parent", desc: "Ready for smart parrots with active care needs", value: "Expert" },
    ],
  },
  {
    id: "purpose",
    num: "04",
    question: "What kind of pet personality do you want?",
    subtitle: "Pick the main trait you'd love most in your new pet.",
    type: "grid",
    options: [
      { label: "Talks & Mimics Words", desc: "Loves learning words, whistles & playful sounds", value: "Talking" },
      { label: "Cuddly & Friendly", desc: "Loves sitting on your shoulder & gentle pets", value: "Friendly" },
      { label: "Colorful & Playful", desc: "Bright feathers, playful energy & fun tricks", value: "Decorative" },
    ],
  },
  {
    id: "space",
    num: "05",
    question: "What kind of home do you live in?",
    subtitle: "Helps us suggest the right pet size and cage fit for your space.",
    type: "grid",
    options: [
      { label: "Apartment / Flat", desc: "Compact cage footprint & apartment-friendly noise", value: "Apartment" },
      { label: "Independent House", desc: "Extra space for large flight cages & playstands", value: "House" },
    ],
  },
  {
    id: "time",
    num: "06",
    question: "How much daily playtime can you share?",
    subtitle: "Helps us pair a pet whose social needs fit your daily schedule.",
    type: "grid",
    options: [
      { label: "30–60 mins a day", desc: "Happy playing with toys in their cage between chats", value: "Low" },
      { label: "2+ hours a day", desc: "Loves lots of out-of-cage play & bonding time", value: "High" },
    ],
  },
];

/* ─── Editorial Quiz Styles ──────────────────────────────────── */
const quizEditorialStyles = `
@keyframes edFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes edScaleIn {
  from { opacity: 0; transform: scale(0.97) translateY(8px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

.ed-quiz-layout {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}
@media (min-width: 960px) {
  .ed-quiz-layout {
    display: grid;
    grid-template-columns: minmax(270px, 340px) 1fr;
    gap: 24px;
    align-items: start;
  }
}

.ed-quiz-box {
  background: #FFFFFF;
  border: 1px solid #E2DDD3;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(21, 43, 23, 0.04);
  padding: clamp(16px, 2vw, 24px);
  width: 100%;
  position: relative;
}

.ed-quiz-opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border-radius: 12px;
  background: #FAF8F5;
  border: 1px solid #E2DDD3;
  cursor: pointer;
  text-align: left;
  font-family: 'Outfit', sans-serif;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
}
.ed-quiz-opt:hover {
  border-color: #1B3B22;
  background: #E7EFE8;
  transform: translateY(-1px);
}
.ed-quiz-opt.active {
  background: #E7EFE8;
  border-color: #1B3B22;
  box-shadow: 0 4px 12px rgba(27, 59, 34, 0.1);
}

.ed-quiz-options {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  margin-bottom: 18px;
}
@media (min-width: 640px) {
  .ed-quiz-options--2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ed-quiz-options--3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ed-quiz-options--5 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ed-quiz-options--5 .ed-quiz-opt:last-child {
    grid-column: 1 / -1;
  }
}
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid #D5CFC4;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s ease;
}
.ed-quiz-opt.active .ed-quiz-options {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  margin-bottom: 18px;
}
@media (min-width: 640px) {
  .ed-quiz-options--2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ed-quiz-options--3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .ed-quiz-options--5 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ed-quiz-options--5 .ed-quiz-opt:last-child {
    grid-column: 1 / -1;
  }
}
  background: #1B3B22;
  border-color: #1B3B22;
}

.ed-btn-next {
  background: #D9381E;
  color: #FFFFFF;
  border: none;
  padding: 10px 20px;
  border-radius: 999px;
  font-family: 'Outfit', sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 4px 12px rgba(217, 56, 30, 0.24);
}
.ed-btn-next:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 18px rgba(217, 56, 30, 0.32);
}
.ed-btn-next:disabled {
  background: #F4F1EC;
  color: #736B5E;
  cursor: not-allowed;
  box-shadow: none;
}

.ed-btn-back {
  background: #FFFFFF;
  color: #152B17;
  border: 1px solid #E2DDD3;
  padding: 9px 18px;
  border-radius: 999px;
  font-family: 'Outfit', sans-serif;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}
.ed-btn-back:hover:not(:disabled) {
  border-color: #1B3B22;
  color: #1B3B22;
  background: #E7EFE8;
}
.ed-btn-back:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
`;

export default function BirdQuiz({ parrots = [] }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [ranked, setRanked] = useState(null);
  const [showOthers, setShowOthers] = useState(false);
  const { settings } = useSettings();

  const currentStep = STEPS[step];

  const selectOption = useCallback((id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }, []);

  const goNext = useCallback(() => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        const results = rankParrots(parrots, answers);
        try {
          localStorage.setItem("ft_quiz_answers", JSON.stringify(answers));
        } catch (_) {}
        setRanked(results);
        setLoading(false);
      }, 950);
    }
  }, [step, answers, parrots]);

  const goBack = useCallback(() => {
    if (step > 0) setStep((s) => s - 1);
  }, [step]);

  const reset = useCallback(() => {
    setStep(0);
    setAnswers({});
    setRanked(null);
    setLoading(false);
  }, []);

  const canNext = Boolean(answers[currentStep?.id]);
  const pct = Math.round(((step + 1) / STEPS.length) * 100);

  const top = ranked?.[0];
  const topImg = top ? resolveBirdImage(top.parrot.image) : "";
  const birdSlug = top ? (top.parrot.slug || top.parrot.id || top.parrot.name?.toLowerCase().replace(/\s+/g, "-")) : "";

  return (
    <section
      id="quiz-inner"
      style={{
        background: "transparent",
        padding: 0,
        position: "relative",
        width: "100%",
        fontFamily: "Outfit, system-ui, sans-serif",
      }}
    >
      <style>{quizEditorialStyles}</style>

      {/* When Results are Ready: Companion Reveal */}
      {ranked && top ? (
        <div style={{ width: "100%", animation: "edFadeUp 0.4s ease both" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#1B3B22",
                marginBottom: 8,
              }}
            >
              Perfect Compatibility Match Found
            </div>
            <h2
              style={{
                fontFamily: "Outfit, system-ui, sans-serif",
                fontSize: "clamp(26px, 3.8vw, 42px)",
                fontWeight: 900,
                color: "#152B17",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Your Ideal{" "}
              <span style={{ color: "#1B3B22" }}>Feathered</span>{" "}
              <span style={{ color: "#D9381E" }}>Companion</span>
            </h2>
          </div>

          {/* Winner Card */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #E2DDD3",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 10px 32px rgba(21, 43, 23, 0.06)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              alignItems: "stretch",
              marginBottom: 28,
            }}
          >
            {/* Left: Gallery Cutout Photo */}
            <div
              style={{
                background: "#FAF8F5",
                padding: "36px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                minHeight: 320,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  background: "#E7EFE8",
                  color: "#1B3B22",
                  border: "1px solid #B8D4BA",
                  padding: "4px 12px",
                  borderRadius: 999,
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {top.score}% Compatibility
              </div>

              <img
                src={topImg}
                alt={top.parrot.name}
                style={{
                  maxWidth: "88%",
                  maxHeight: 280,
                  objectFit: "contain",
                  filter: "drop-shadow(0 12px 20px rgba(15, 23, 42, 0.15))",
                }}
              />
            </div>

            {/* Right: Editorial Profile Details */}
            <div
              style={{
                padding: "clamp(24px, 4vw, 36px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#736B5E" }}>
                    Curated Avian Pair
                  </span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: "#1B3B22" }}>
                    {top.parrot.price}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "Outfit, system-ui, sans-serif",
                    fontSize: "clamp(22px, 2.4vw, 28px)",
                    fontWeight: 800,
                    color: "#152B17",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    marginBottom: 10,
                  }}
                >
                  {top.parrot.name}
                </h3>

                {/* Compatibility Chips */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                  <div style={{ background: "#FAF8F5", border: "1px solid #E2DDD3", borderRadius: 8, padding: "4px 10px", fontSize: 11.5, fontWeight: 600, color: "#152B17" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Home size={13} /> <span>{answers.space || "Apartment Friendly"}</span></span>
                  </div>
                  <div style={{ background: "#FAF8F5", border: "1px solid #E2DDD3", borderRadius: 8, padding: "4px 10px", fontSize: 11.5, fontWeight: 600, color: "#152B17" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Volume2 size={13} /> <span>{answers.noise || "Low"} Noise</span></span>
                  </div>
                  <div style={{ background: "#FAF8F5", border: "1px solid #E2DDD3", borderRadius: 8, padding: "4px 10px", fontSize: 11.5, fontWeight: 600, color: "#152B17" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Award size={13} /> <span>{answers.experience || "Beginner Friendly"}</span></span>
                  </div>
                </div>

                {/* Avian Reason */}
                <div
                  style={{
                    borderLeft: "2px solid #1B3B22",
                    paddingLeft: 14,
                    marginBottom: 24,
                  }}
                >
                  <p style={{ fontSize: 13.5, color: "#736B5E", lineHeight: 1.7, margin: 0, fontStyle: "italic" }}>
                    &ldquo;{top.reason}&rdquo;
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to={`/breed/${birdSlug}`} className="ed-btn-next" style={{ textDecoration: "none", flex: "1 1 auto" }}>
                  <span>View Breed Profile &rarr;</span>
                </Link>

                <a
                  href={getWALink(top.parrot.name, settings?.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="ed-btn-back"
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><MessageCircle size={15} /> <span>Inquire on WhatsApp</span></span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #E2DDD3", paddingTop: 18 }}>
            <button type="button" onClick={reset} className="ed-btn-back">
              &larr; Retake Compatibility Quiz
            </button>
            <Link to="/birds" style={{ fontSize: 13, fontWeight: 700, color: "#1B3B22", textDecoration: "none" }}>
              Explore All Pet Birds &rarr;
            </Link>
          </div>
        </div>
      ) : (
        /* Full-Width 2-Column Split Question Stepper */
        <div className="ed-quiz-layout">
          {/* Left Column: Guidance & Live Spec Tracker */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#1B3B22",
                  marginBottom: 6,
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, verticalAlign: "middle", marginRight: 4 }}><Compass size={12} /></span> 60-Second Pet Finder &bull; Step {currentStep.num} of 06
              </div>

              <h2
                style={{
                  fontFamily: "Outfit, system-ui, sans-serif",
                  fontSize: "clamp(19px, 1.9vw, 24px)",
                  fontWeight: 800,
                  color: "#152B17",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  margin: "0 0 6px 0",
                }}
              >
                Find Your Perfect{" "}
                <span style={{ color: "#1B3B22" }}>Pet Match</span>
              </h2>

              <p style={{ fontSize: 13, color: "#736B5E", lineHeight: 1.5, margin: 0 }}>
                Answer 6 quick questions about your home, budget, and routine to match your ideal bird.
              </p>
            </div>

            {/* Live Criteria Spec Sheet */}
            <div
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2DDD3",
                borderRadius: 14,
                padding: "14px 16px",
                boxShadow: "0 2px 10px rgba(21, 43, 23, 0.03)",
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", color: "#1B3B22", marginBottom: 10 }}>
                Your Quiz Selections
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 7, fontSize: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#736B5E" }}>Budget:</span>
                  <span style={{ fontWeight: 700, color: answers.budget ? "#152B17" : "#736B5E" }}>
                    {answers.budget ? (answers.budget >= 999999 ? "Any budget" : `Under ₹${answers.budget.toLocaleString()}`) : "Not set"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#736B5E" }}>Noise Preference:</span>
                  <span style={{ fontWeight: 700, color: answers.noise ? "#152B17" : "#736B5E" }}>
                    {answers.noise || "Not set"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#736B5E" }}>Experience:</span>
                  <span style={{ fontWeight: 700, color: answers.experience ? "#152B17" : "#736B5E" }}>
                    {answers.experience || "Not set"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#736B5E" }}>Home Type:</span>
                  <span style={{ fontWeight: 700, color: answers.space ? "#152B17" : "#736B5E" }}>
                    {answers.space || "Not set"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Question Card */}
          <div className="ed-quiz-box">
            {loading ? (
              <div style={{ textAlign: "center", padding: "32px 16px", animation: "edFadeUp 0.3s ease both" }}>
                <div style={{ fontFamily: "Outfit, system-ui, sans-serif", fontSize: 20, fontWeight: 800, color: "#1B3B22", marginBottom: 6 }}>
                  Finding Your Best Pet Match...
                </div>
                <p style={{ fontSize: 13, color: "#736B5E", maxWidth: 360, margin: "0 auto" }}>
                  Checking personality traits and care compatibility across {parrots.length || "our"} pet breeds.
                </p>
              </div>
            ) : (
              <div key={step} style={{ animation: "edScaleIn 0.3s ease both" }}>
                {/* Stepper Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <span
                    style={{
                      fontFamily: "Outfit, system-ui, sans-serif",
                      fontSize: 12.5,
                      fontWeight: 800,
                      color: "#1B3B22",
                    }}
                  >
                    Step {currentStep.num} / 06
                  </span>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: "#736B5E" }}>
                    {pct}% Completed
                  </span>
                </div>

                {/* Progress Line */}
                <div style={{ height: 3, background: "#E2DDD3", borderRadius: 999, overflow: "hidden", marginBottom: 14, position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      background: "#1B3B22",
                      width: `${pct}%`,
                      transition: "width 0.4s ease",
                    }}
                  />
                </div>

                {/* Question */}
                <div style={{ marginBottom: 14 }}>
                  <h3
                    style={{
                      fontFamily: "Outfit, system-ui, sans-serif",
                      fontSize: "clamp(17px, 1.6vw, 21px)",
                      fontWeight: 800,
                      color: "#152B17",
                      lineHeight: 1.2,
                      marginBottom: 4,
                      marginTop: 0,
                    }}
                  >
                    {currentStep.question}
                  </h3>
                  <p style={{ fontSize: 12.5, color: "#736B5E", margin: 0 }}>
                    {currentStep.subtitle}
                  </p>
                </div>

                {/* Options Grid */}
                <div className={`ed-quiz-options ed-quiz-options--${currentStep.options.length}`}>
                  {currentStep.options.map((opt) => {
                    const isSelected = answers[currentStep.id] === opt.value;
                    return (
                      <button
                        type="button"
                        key={opt.value}
                        className={`ed-quiz-opt${isSelected ? " active" : ""}`}
                        onClick={() => selectOption(currentStep.id, opt.value)}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: isSelected ? "#1B3B22" : "#152B17" }}>
                            {opt.label}
                          </div>
                          {opt.desc && (
                            <div style={{ fontSize: 11.5, color: "#736B5E", marginTop: 1 }}>
                              {opt.desc}
                            </div>
                          )}
                        </div>

                        <div className="ed-radio-mark">
                          {isSelected && (
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFFFFF" }} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Buttons */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={step === 0}
                    className="ed-btn-back"
                    style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
                  >
                    <ArrowLeft size={14} strokeWidth={2.2} />
                    <span>Previous</span>
                  </button>

                  <button type="button" onClick={goNext} disabled={!canNext} className="ed-btn-next" style={{ minWidth: 140 }}>
                    <span>{step === STEPS.length - 1 ? "Reveal Compatible Companion" : "Next Step"}</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}