import { Briefcase } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
      <FadeIn>
        <div className="section-heading">
          <Briefcase size={14} /> Experience
        </div>
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {CONFIG.experience.map((exp, i) => (
          <FadeIn key={exp.company} delay={0.12 * i}>
            <div className="exp-card">
              <div className="exp-header" style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}>
                <div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 600, letterSpacing: "-0.01em", color: "var(--text-primary)" }}>
                    {exp.role}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                    {exp.company}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", fontFamily: "'JetBrains Mono', monospace" }}>
                    {exp.date}
                  </p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", marginTop: "0.1rem" }}>
                    {exp.location}
                  </p>
                </div>
              </div>

              <ul style={{
                marginTop: "1rem",
                paddingLeft: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem",
              }}>
                {exp.bullets.map((b, j) => (
                  <li key={j} style={{
                    fontSize: "0.85rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.75,
                    fontWeight: 300,
                    paddingLeft: "1.1rem",
                    position: "relative",
                  }}>
                    <span style={{
                      position: "absolute",
                      left: 0,
                      color: "var(--text-dim)",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}>›</span>
                    {b}
                  </li>
                ))}
              </ul>

              {exp.tech && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginTop: "1rem" }}>
                  {exp.tech.map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
