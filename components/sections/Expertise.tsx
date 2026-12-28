import type { Dictionary } from "@/content/types";
import { GoldAmbient } from "../GoldAmbient";
import { Icon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function Expertise({ dict }: { dict: Dictionary }) {
  const { expertise } = dict;
  const allTechnologies = expertise.technologies;
  // Keep the scroll speed of the original 18-item track (143 characters over 60s).
  const trackLength = allTechnologies.reduce((sum, tech) => sum + tech.length + 5, 0);
  const duration = Math.round((60 * trackLength) / (143 + 18 * 5));

  return (
    <Section id="expertise" className="section-tinted expertise-section">
      <GoldAmbient variant="expertise" />
      <div className="expertise-light" aria-hidden="true">
        <span className="expertise-light-core" />
        <span className="expertise-light-halo" />
      </div>
      <div className="container">
        <SectionHeading
          id="expertise"
          locale={dict.locale}
          label={dict.sectionLabels.expertise}
          title={expertise.title}
          intro={expertise.intro}
        />
      </div>

      <div className="marquee reveal reveal-fade" aria-hidden="true">
        <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
          {[...allTechnologies, ...allTechnologies].map((tech, i) => (
            <span key={`${tech}-${i}`} className="marquee-item">
              {tech}
              <i className="marquee-star">✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <ul className="highlight-strip reveal reveal-card reveal-group">
          {expertise.highlights.map((item) => (
            <li key={item.title} className="highlight-item">
              <span className="card-icon">
                <Icon name={item.icon} />
              </span>
              <div>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="card-text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
