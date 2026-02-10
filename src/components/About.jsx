import { User, GraduationCap, MapPin, Code2 } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function About() {
  return (
    <section id="about" style={{ padding: "3.5rem 2rem 5rem", maxWidth: "900px", margin: "0 auto" }}>
      <FadeIn>
        <div className="section-heading">
          <User size={14} /> About
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p style={{
          fontSize: "1.05rem",
          lineHeight: 1.85,
          color: "var(--text-secondary)",
          fontWeight: 300,
          marginBottom: "2rem",
        }}>
          {CONFIG.about}
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="about-cards-row" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          <div className="about-info-card" style={{ flex: 1, minWidth: "240px" }}>
            <GraduationCap size={20} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                {CONFIG.education.school}
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", marginTop: "0.1rem" }}>
                {CONFIG.education.degree}
              </p>
              <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", marginTop: "0.1rem" }}>
                {CONFIG.education.date}
              </p>
            </div>
          </div>
          <div className="about-info-card" style={{ minWidth: "180px" }}>
            <MapPin size={20} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                {CONFIG.location}
              </p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-dim)", marginTop: "0.1rem" }}>
                Based in
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.3}>
        <div style={{ marginTop: "0.5rem" }}>
          <div className="section-heading" style={{ marginBottom: "1.25rem" }}>
            <Code2 size={14} /> Skills & Technologies
          </div>
          <div className="about-skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
            {Object.entries(CONFIG.skills).map(([category, items]) => (
              <div key={category} className="skill-card">
                <h4>{category}</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                  {items.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
