import type { Dictionary } from "@/content/types";
import { Icon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function WhyNovix({ dict }: { dict: Dictionary }) {
  const { why } = dict;
  return (
    <Section id="why-novix">
      <div className="container">
        <SectionHeading
          id="why-novix"
          locale={dict.locale}
          label={dict.sectionLabels["why-novix"]}
          title={why.title}
          intro={why.intro}
          align="center"
        />
        <ul className="why-grid">
          {why.items.map((item) => (
            <li key={item.title} className="why-item card reveal reveal-card">
              <span className="card-icon">
                <Icon name={item.icon} />
              </span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
