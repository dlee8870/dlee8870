import { Briefcase } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "5rem 3rem", maxWidth: "1200px", margin: "0 auto" }}>
      <FadeIn>
        <span className="section-label"><Briefcase size={12} /> Experience</span>
      </FadeIn>

      <div className="experience-list" style={{ marginTop: "1.25rem" }}>
        {CONFIG.experience.map((exp, i) => (
          <FadeIn key={exp.company} delay={0.1 * i}>
            <article className="experience-entry">
              <div className="experience-meta">
                <p className="experience-date">{exp.date}</p>
                <p className="experience-location">{exp.location}</p>
              </div>

              <div className="experience-main">
                <h3 className="experience-role">{exp.role}</h3>
                <p className="experience-company">{exp.company}</p>

                <ul className="experience-bullets">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>

                {exp.tech?.length > 0 && (
                  <p className="experience-tech">
                    <span>Tech:</span> {exp.tech.join(" | ")}
                  </p>
                )}
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
