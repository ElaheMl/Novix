import Image from "next/image";
import type { Dictionary } from "@/content/types";
import { toLocaleDigits } from "@/lib/digits";
import studio from "@/public/images/about-studio.jpg";
import { GoldAmbient } from "../GoldAmbient";
import { Icon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function About({ dict }: { dict: Dictionary }) {
  const { about } = dict;
  return (
    <Section id="about" className="about-section">
      <GoldAmbient variant="about" />
      <div className="about-stage">
        <div className="about-backdrop">
          <Image
            src={studio}
            alt={about.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 64vw"
            placeholder="blur"
            className="about-backdrop-img"
          />
          <span className="about-backdrop-light" aria-hidden="true" />
          <span className="about-backdrop-sheen" aria-hidden="true" />
        </div>

        <div className="container about-stage-inner">
          <div className="about-copy">
            <SectionHeading id="about" locale={dict.locale} label={dict.sectionLabels.about} title={about.title} />
            <p className="about-intro reveal">{about.intro}</p>
            <blockquote className="about-mission reveal">
              <p>{about.mission}</p>
            </blockquote>
            <ul className="pillars">
              {about.pillars.map((pillar, i) => (
                <li key={pillar.title} className="pillar reveal" style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}>
                  <span className="pillar-index gold-text">{toLocaleDigits(String(i + 1).padStart(2, "0"), dict.locale)}</span>
                  <div>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-text">{pillar.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="stat-cards">
          {about.stats.map((stat, i) => (
            <li
              key={stat.label}
              className="stat-card spotlight reveal"
              style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}
            >
              <span className="spot" aria-hidden="true" />
              <span className="stat-card-icon">
                <Icon name={stat.icon} />
              </span>
              <div className="stat-card-body">
                <p className="stat-card-value">
                  <bdi className="gold-text" data-count>
                    {stat.value}
                  </bdi>
                </p>
                <p className="stat-card-label">{stat.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
