import { Terminal, ExternalLink, Github } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

function BrowserMockup({ project }) {
  return (
    <div className="project-mockup">
      <div className="project-mockup-bar">
        <span style={{ background: "#ef4444" }} />
        <span style={{ background: "#eab308" }} />
        <span style={{ background: "#22c55e" }} />
        <span style={{
          marginLeft: "auto",
          fontSize: "0.65rem",
          color: "var(--text-dim)",
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          {project.name.toLowerCase().replace(/\s+/g, "-")}.dev
        </span>
      </div>
      <div className="project-mockup-screen" style={{ background: project.gradient }}>
        {project.screenshot ? (
          <img src={project.screenshot} alt={project.name} />
        ) : (
          <span style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.15))" }}>
            {project.icon}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "5rem 3rem", maxWidth: "1200px", margin: "0 auto" }}>
      <FadeIn>
        <span className="section-label"><Terminal size={12} /> Projects</span>
        <h2 className="section-title">What I've built</h2>
        <p className="section-subtitle" style={{ marginBottom: "2.5rem" }}>
          A selection of personal and academic projects spanning full-stack development, machine learning, and developer tools.
        </p>
      </FadeIn>

      <div className="projects-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "1.25rem",
      }}>
        {CONFIG.projects.map((project, i) => (
          <FadeIn key={project.name} delay={0.08 * i}>
            <div className="project-card">
              <BrowserMockup project={project} />
              <div className="project-body">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.35rem" }}>
                  <h3 style={{
                    fontSize: "1.1rem",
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
                      transition: "color 0.2s",
                      textDecoration: "none",
                      flexShrink: 0,
                      marginLeft: "0.75rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      fontSize: "0.75rem",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
                  >
                    <Github size={14} />
                    <ExternalLink size={12} />
                  </a>
                </div>

                <p style={{
                  fontSize: "0.72rem",
                  color: "var(--text-dim)",
                  marginBottom: "0.65rem",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {project.date}
                </p>

                <p style={{
                  fontSize: "0.88rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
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
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
