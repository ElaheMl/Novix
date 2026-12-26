import type { Dictionary } from "@/content/types";
import { toLocaleDigits } from "@/lib/digits";
import { GoldAmbient } from "../GoldAmbient";
import { Icon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function Expertise({ dict }: { dict: Dictionary }) {
  const { expertise } = dict;
  const allTechnologies = expertise.groups.flatMap((group) => group.technologies);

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

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...allTechnologies, ...allTechnologies].map((tech, i) => (
            <span key={`${tech}-${i}`} className="marquee-item">
              {tech}
              <i className="marquee-star">✦</i>
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <ul className="skill-grid">
          {expertise.groups.map((group, i) => (
            <li
              key={group.name}
              className="skill-card card spotlight reveal"
              style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}
            >
              <span className="spot" aria-hidden="true" />
              <div className="skill-card-head">
                <span className="card-icon">
                  <Icon name={group.icon} />
                </span>
                <span className="skill-count">
                  {toLocaleDigits(String(group.technologies.length), dict.locale)} {expertise.toolsLabel}
                </span>
              </div>
              <h3 className="card-title">{group.name}</h3>
              <ul className="skill-list">
                {group.technologies.map((tech) => (
                  <li key={tech}>
                    <bdi>{tech}</bdi>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <ul className="highlight-strip reveal">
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
