import type { Dictionary } from "@/content/types";
import { GoldAmbient } from "../GoldAmbient";
import { Section, SectionHeading } from "../Section";

export function Process({ dict }: { dict: Dictionary }) {
  const { process } = dict;
  return (
    <Section id="process" className="section-tinted process-section">
      <GoldAmbient variant="process" particles={8} />
      <div className="container">
        <SectionHeading
          id="process"
          locale={dict.locale}
          label={dict.sectionLabels.process}
          title={process.title}
          intro={process.intro}
          align="center"
        />
        <div className="timeline" data-timeline>
          <span className="timeline-track" aria-hidden="true">
            <span className="timeline-progress" />
          </span>
          <ol className="timeline-steps">
            {process.steps.map((step) => (
              <li key={step.number} className="timeline-step" data-timeline-step>
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-card card spotlight reveal reveal-card">
                  <span className="spot" aria-hidden="true" />
                  <span className="timeline-number" aria-hidden="true">
                    {step.number}
                  </span>
                  <h3 className="card-title">{step.title}</h3>
                  <p className="card-text">{step.description}</p>
                  <ul className="tag-list">
                    {step.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
