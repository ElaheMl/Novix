import type { Dictionary } from "@/content/types";
import { toLocaleDigits } from "@/lib/digits";
import { GoldAmbient } from "../GoldAmbient";
import { ArrowIcon } from "../Icon";
import { Section, SectionHeading } from "../Section";

export function Faq({ dict }: { dict: Dictionary }) {
  const { faq } = dict;
  return (
    <Section id="faq" className="faq-section">
      <GoldAmbient variant="faq" particles={6} />
      <div className="container faq-layout">
        <div className="faq-aside">
          <SectionHeading id="faq" locale={dict.locale} label={dict.sectionLabels.faq} title={faq.title} intro={faq.intro} />
          <div className="faq-cta gold-border spotlight reveal">
            <span className="spot" aria-hidden="true" />
            <h3 className="faq-cta-title">{faq.ctaTitle}</h3>
            <p className="card-text">{faq.ctaText}</p>
            <a href="#contact" className="btn btn-gold">
              {faq.ctaButton}
              <ArrowIcon />
            </a>
          </div>
        </div>

        <div className="faq-list">
          {faq.items.map((item, i) => (
            <details
              key={item.question}
              className="faq-item reveal"
              style={{ "--delay": `${Math.min(i, 4) * 60}ms` } as React.CSSProperties}
            >
              <summary>
                <span className="faq-index" aria-hidden="true">
                  {toLocaleDigits(String(i + 1).padStart(2, "0"), dict.locale)}
                </span>
                <span className="faq-question">{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
