import { Terminal, ExternalLink } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "5rem 2rem", maxWidth: "900px", margin: "0 auto" }}>
      <FadeIn>
        <div className="section-heading">
          <Terminal size={14} /> Projects
        </div>
      </FadeIn>

      <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {CONFIG.projects.map((project, i) => (
          <FadeIn key={project.name} delay={0.08 * i}>
            <div className="project-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                <h3 style={{
                  fontSize: "1.08rem",
                  fontWeight: 600,
                  letterSpacing: "-0.015em",
                  color: "var(--text-primary)",
                }}>
                  {project.name}
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--text-dim)",
                    transition: "color 0.3s",
                    textDecoration: "none",
                    flexShrink: 0,
                    marginLeft: "0.5rem",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
                >
                  <ExternalLink size={16} />
                </a>
              </div>

              <p style={{
                fontSize: "0.72rem",
                color: "var(--text-dim)",
                marginBottom: "0.85rem",
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                {project.date}
              </p>

              <p style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                marginBottom: "1.25rem",
                flex: 1,
                fontWeight: 300,
              }}>
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
