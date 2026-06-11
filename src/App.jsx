import { useState } from "react";

const slides = [
  {
    id: 1,
    project: "IFRS 15",
    label: "Revenue Recognition",
    color: "#0B2E5F",
    accent: "#00A1E0",
    highlight: "#E8F4FD",
    icon: "💼",
    title: "Delivering IFRS 15 Compliance",
    subtitle: "Certinia FinancialForce × Salesforce CRM Integration",
    sections: [
      {
        heading: "The Challenge",
        icon: "⚠️",
        content: [
          "Finance and CRM teams operated in silos — revenue data was manually reconciled at month-end, creating audit risk and compliance exposure across multi-currency, multi-region contracts.",
          "No single source of truth existed between Salesforce and Certinia for performance obligations, milestone billing, or revenue schedules.",
          "The business had a hard regulatory deadline with no option to slip."
        ]
      },
      {
        heading: "My Approach & Leadership",
        icon: "🧭",
        content: [
          "Brought finance, CRM, and engineering into one room early — facilitated workshops to build a shared contract lifecycle map before touching architecture.",
          "Delegated integration design to senior engineers while I owned stakeholder alignment, risk triage, and delivery governance.",
          "Set clear priorities: compliance-critical items first, phased delivery for enhancements — and was transparent with stakeholders about trade-offs.",
          "Established a daily stand-up bridge between the finance ops and Salesforce teams to keep both sides unblocked."
        ]
      },
      {
        heading: "Obstacles Overcome",
        icon: "🚧",
        content: [
          "Late-stage audit flagged data access and security gaps — ran an emergency triage sprint, tiered risks, and resolved critical items without slipping go-live.",
          "Finance team's UAT revealed revenue rule gaps not caught earlier — accelerated a focused fix cycle and introduced earlier business involvement as a standard practice going forward."
        ]
      },
      {
        heading: "Outcome & Results",
        icon: "✅",
        content: [
          "Delivered IFRS 15-compliant revenue recognition across multi-currency, multi-region contracts — on time.",
          "Eliminated manual month-end reconciliation, replacing it with real-time revenue schedule sync between Salesforce and Certinia.",
          "Finance team gained full audit-ready visibility through a CRM Analytics dashboard they owned and operated independently.",
          "Established a reusable integration pattern now used across other finance-CRM touchpoints."
        ]
      }
    ],
    stat: { value: "100%", label: "Audit-Ready on Go-Live" },
    stat2: { value: "Zero", label: "Manual Reconciliation Post Launch" }
  },
  {
    id: 2,
    project: "Lead Management",
    label: "Einstein AI + Sales Cloud",
    color: "#0D5C3A",
    accent: "#00C781",
    highlight: "#E6F9F1",
    icon: "🎯",
    title: "Transforming Lead Management",
    subtitle: "Einstein Lead Scoring × Agentforce × Sales Cloud Automation",
    sections: [
      {
        heading: "The Challenge",
        icon: "⚠️",
        content: [
          "Sales reps were working off gut feel — lead distribution was round-robin with no intelligence, causing high-value leads to sit unworked while reps chased cold ones.",
          "Conversion rates were flat, sales ops had no confidence in the pipeline data, and there was deep scepticism about whether AI scoring would actually change behaviour.",
          "Previous attempts at lead scoring had been shelved because scores weren't trusted or acted on."
        ]
      },
      {
        heading: "My Approach & Leadership",
        icon: "🧭",
        content: [
          "Started with listening — spent time with reps and sales ops to understand why previous scoring attempts had failed before proposing anything.",
          "Ran a focused pilot in one region first, delegating the Einstein configuration and Flow automation to the platform team while I managed the sales stakeholder relationship.",
          "Prioritised adoption over perfection — surfaced scores in the rep's existing daily view rather than a separate tool, and tied it into routing logic immediately.",
          "Set up a quarterly model review cadence with data science to ensure scores stayed accurate and trusted over time."
        ]
      },
      {
        heading: "Obstacles Overcome",
        icon: "🚧",
        content: [
          "Initial scepticism from senior sales leaders — addressed by letting pilot data speak for itself rather than pushing the case top-down.",
          "Model accuracy drifted after initial deployment — built a structured feedback loop between sales ops and the Einstein model to recalibrate based on real outcomes.",
          "Change management was as hard as the technical build — ran enablement sessions and made sales ops co-owners of the scoring framework."
        ]
      },
      {
        heading: "Outcome & Results",
        icon: "✅",
        content: [
          "35% improvement in lead-to-opportunity conversion rate following full rollout.",
          "Intelligent routing replaced round-robin — high-scoring leads now reach the right rep within minutes, not days.",
          "Sales ops moved from reactive pipeline reviews to proactive, data-driven lead management.",
          "Sceptics became advocates — the framework is now a standard part of onboarding for new sales regions."
        ]
      }
    ],
    stat: { value: "35%", label: "Lift in Lead-to-Opportunity Conversion" },
    stat2: { value: "Adopted", label: "Across All Sales Regions" }
  }
];

const leadershipStyle = {
  traits: [
    { icon: "🧩", title: "Collaborative First", desc: "I bring people into the problem before I bring them a solution. Alignment beats speed every time." },
    { icon: "🎯", title: "Outcome Focused", desc: "I set clear priorities — critical path items get my energy, everything else gets delegated to the right people." },
    { icon: "🔍", title: "Transparent Under Pressure", desc: "I surface risks early and make trade-offs visible. I'd rather have a hard conversation than a last-minute crisis." },
    { icon: "🌱", title: "People Developer", desc: "I delegate with intent — giving engineers ownership, not just tasks. Growth happens through real responsibility." }
  ]
};

export default function BusinessCaseSlides() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeSection, setActiveSection] = useState(null);

  const slide = slides[activeSlide];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#F0F4F8", minHeight: "100vh", padding: "24px 16px" }}>
      {/* Tab Navigation */}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => { setActiveSlide(i); setActiveSection(null); }}
            style={{
              padding: "10px 24px",
              borderRadius: 50,
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 14,
              background: activeSlide === i ? s.color : "#fff",
              color: activeSlide === i ? "#fff" : "#555",
              boxShadow: activeSlide === i ? `0 4px 14px ${s.color}55` : "0 2px 6px #0001",
              transition: "all 0.2s"
            }}
          >
            {s.icon} {s.project}
          </button>
        ))}
        <button
          onClick={() => { setActiveSlide(2); setActiveSection(null); }}
          style={{
            padding: "10px 24px",
            borderRadius: 50,
            border: "none",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: 14,
            background: activeSlide === 2 ? "#5A2D82" : "#fff",
            color: activeSlide === 2 ? "#fff" : "#555",
            boxShadow: activeSlide === 2 ? "0 4px 14px #5A2D8255" : "0 2px 6px #0001",
            transition: "all 0.2s"
          }}
        >
          🧠 Leadership Style
        </button>
      </div>

      {activeSlide < 2 ? (
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          {/* Slide Header */}
          <div style={{
            background: slide.color,
            borderRadius: "20px 20px 0 0",
            padding: "36px 40px 28px",
            color: "#fff",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", top: -30, right: -30, width: 160, height: 160,
              borderRadius: "50%", background: slide.accent, opacity: 0.15
            }} />
            <div style={{
              display: "inline-block", background: slide.accent, color: "#fff",
              borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700,
              letterSpacing: 1, marginBottom: 12, textTransform: "uppercase"
            }}>
              {slide.label}
            </div>
            <h1 style={{ margin: "0 0 6px", fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>{slide.title}</h1>
            <p style={{ margin: 0, opacity: 0.75, fontSize: 15 }}>{slide.subtitle}</p>

            {/* Stats */}
            <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
              {[slide.stat, slide.stat2].map((s, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.12)", borderRadius: 12,
                  padding: "14px 20px", backdropFilter: "blur(4px)"
                }}>
                  <div style={{ fontSize: 26, fontWeight: 900, color: slide.accent }}>{s.value}</div>
                  <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div style={{ background: "#fff", borderRadius: "0 0 20px 20px", padding: "8px 0", boxShadow: "0 8px 30px #0001" }}>
            {slide.sections.map((sec, i) => (
              <div key={i} style={{ borderBottom: i < slide.sections.length - 1 ? "1px solid #F0F4F8" : "none" }}>
                <button
                  onClick={() => setActiveSection(activeSection === i ? null : i)}
                  style={{
                    width: "100%", textAlign: "left", padding: "18px 32px",
                    background: activeSection === i ? slide.highlight : "transparent",
                    border: "none", cursor: "pointer", display: "flex",
                    alignItems: "center", gap: 12, transition: "background 0.2s"
                  }}
                >
                  <span style={{ fontSize: 20 }}>{sec.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 16, color: slide.color, flex: 1 }}>{sec.heading}</span>
                  <span style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: activeSection === i ? slide.color : "#EEF2F7",
                    color: activeSection === i ? "#fff" : "#888",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, fontWeight: 700, transition: "all 0.2s", flexShrink: 0
                  }}>
                    {activeSection === i ? "−" : "+"}
                  </span>
                </button>
                {activeSection === i && (
                  <div style={{ padding: "4px 32px 20px 64px" }}>
                    {sec.content.map((point, j) => (
                      <div key={j} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                        <div style={{
                          width: 8, height: 8, borderRadius: "50%",
                          background: slide.accent, marginTop: 7, flexShrink: 0
                        }} />
                        <p style={{ margin: 0, fontSize: 14, color: "#444", lineHeight: 1.65 }}>{point}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Presenter note */}
          <p style={{ textAlign: "center", color: "#999", fontSize: 12, marginTop: 16 }}>
            💡 Click each section to expand — use this to guide your 10–15 min walkthrough
          </p>
        </div>
      ) : (
        /* Leadership Style Slide */
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{
            background: "#5A2D82",
            borderRadius: "20px 20px 0 0",
            padding: "36px 40px 28px",
            color: "#fff",
            position: "relative", overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", top: -30, right: -30, width: 160, height: 160,
              borderRadius: "50%", background: "#9B59B6", opacity: 0.2
            }} />
            <div style={{
              display: "inline-block", background: "#9B59B6", color: "#fff",
              borderRadius: 6, padding: "4px 12px", fontSize: 12, fontWeight: 700,
              letterSpacing: 1, marginBottom: 12, textTransform: "uppercase"
            }}>
              Slide 3 of 3
            </div>
            <h1 style={{ margin: "0 0 6px", fontSize: 28, fontWeight: 800 }}>My Leadership Style</h1>
            <p style={{ margin: 0, opacity: 0.75, fontSize: 15 }}>How I show up for teams, stakeholders, and problems</p>
          </div>

          <div style={{
            background: "#fff", borderRadius: "0 0 20px 20px",
            padding: "32px", boxShadow: "0 8px 30px #0001",
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16
          }}>
            {leadershipStyle.traits.map((t, i) => (
              <div key={i} style={{
                background: "#F8F4FC", borderRadius: 14, padding: "22px 24px",
                borderLeft: "4px solid #5A2D82"
              }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{t.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#5A2D82", marginBottom: 6 }}>{t.title}</div>
                <p style={{ margin: 0, fontSize: 13, color: "#555", lineHeight: 1.65 }}>{t.desc}</p>
              </div>
            ))}

            <div style={{
              gridColumn: "1 / -1", background: "#F0EDF8", borderRadius: 14,
              padding: "22px 28px", marginTop: 4, borderLeft: "4px solid #9B59B6"
            }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#5A2D82", marginBottom: 10 }}>
                🗣️ In my own words...
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "#444", lineHeight: 1.75, fontStyle: "italic" }}>
                "I lead by creating clarity — on the problem, the priorities, and the people who own what. I don't believe in heroics. I believe in teams that are well-aligned, well-supported, and trusted to do their best work. My job is to remove the noise, protect the team from unnecessary pressure, and make sure we're always solving the right problem — not just the loudest one."
              </p>
            </div>
          </div>

          <p style={{ textAlign: "center", color: "#999", fontSize: 12, marginTop: 16 }}>
            💡 Use this slide to close — tie your leadership style back to the outcomes from Slides 1 & 2
          </p>
        </div>
      )}
    </div>
  );
}