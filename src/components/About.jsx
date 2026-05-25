import { User, GraduationCap, MapPin, Code2, Coffee } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function About() {
  const initials = CONFIG.name.split(" ").map((n) => n[0]).join("");

  return (
    <section id="about" style={{ padding: "5rem 3rem", maxWidth: "1200px", margin: "0 auto" }}>
      <FadeIn>
        <span className="section-label"><User size={12} /> About Me</span>
        <h2 className="section-title">Get to know me</h2>
      </FadeIn>

      <div className="about-layout" style={{ display: "flex", gap: "3.5rem", alignItems: "flex-start", marginBottom: "3rem" }}>
        <FadeIn delay={0.1}>
          <div className="about-photo-wrapper">
            {CONFIG.photo ? (
              <img src={CONFIG.photo} alt={CONFIG.name} />
            ) : (
              <span style={{ fontSize: "4rem", fontWeight: 800, color: "rgba(255,255,255,0.7)" }}>
                {initials}
              </span>
            )}
          </div>
        </FadeIn>

        <div style={{ flex: 1 }}>
          <FadeIn delay={0.15}>
            <p style={{
              fontSize: "1.05rem",
              lineHeight: 1.85,
              color: "var(--text-secondary)",
              fontWeight: 300,
              marginBottom: "1.25rem",
            }}>
              {CONFIG.about}
            </p>
            <p style={{
              fontSize: "1.05rem",
              lineHeight: 1.85,
              color: "var(--text-secondary)",
              fontWeight: 300,
              marginBottom: "1.75rem",
            }}>
              {CONFIG.personal}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
              <div className="info-card">
                <div className="info-card-icon"><GraduationCap size={16} /></div>
                <div>
                  <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {CONFIG.education.school}
                  </p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>
                    {CONFIG.education.degree} · {CONFIG.education.date}
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-card-icon"><MapPin size={16} /></div>
                <div>
                  <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {CONFIG.location}
                  </p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>Based in</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn delay={0.25}>
        <span className="section-label" style={{ marginTop: "1rem" }}><Code2 size={12} /> Skills & Technologies</span>
        <div className="skills-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "0.85rem",
          marginTop: "1.25rem",
        }}>
          {Object.entries(CONFIG.skills).map(([category, items]) => (
            <div key={category} className="skill-card">
              <h4>{category}</h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                {items.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
