import type { Dictionary } from "@/content/types";
import { ArrowIcon, Icon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function Services({ dict }: { dict: Dictionary }) {
  const { services } = dict;
  return (
    <Section id="services" className="services-section">
      <div className="services-backdrop" aria-hidden="true">
        <span className="services-glow" />
        <span className="services-lines" />
        <span className="services-spark services-spark-a" />
        <span className="services-spark services-spark-b" />
        <span className="hero-grain" />
      </div>
      <div className="container">
        <SectionHeading
          id="services"
          locale={dict.locale}
          label={dict.sectionLabels.services}
          title={services.title}
          intro={services.intro}
        />
        <ul className="services-grid">
          {services.items.map((service, i) => (
            <li
              key={service.id}
              className="service-card card reveal"
              style={{ "--delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
            >
              <span className="card-icon">
                <Icon name={service.icon} />
              </span>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-text">{service.description}</p>
              <ul className="tag-list">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a href="#contact" data-service={service.id} className="card-link">
                {services.discuss}
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
