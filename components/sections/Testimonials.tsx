import type { Dictionary } from "@/content/types";
import { CarouselControls } from "../CarouselControls";
import { Section, SectionHeading } from "../Section";

export function Testimonials({ dict }: { dict: Dictionary }) {
  const { testimonials } = dict;
  return (
    <Section id="testimonials" className="section-tinted">
      <div className="container">
        <SectionHeading
          id="testimonials"
          locale={dict.locale}
          label={dict.sectionLabels.testimonials}
          title={testimonials.title}
          align="center"
        />
        <ul id="testimonials-track" className="testimonials-grid">
          {testimonials.items.map((item, i) => (
            <li key={item.name} className="reveal" style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}>
              <figure className="testimonial card">
                <span className="testimonial-mark gold-text" aria-hidden="true">
                  ❝
                </span>
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="testimonial-name">{item.name}</span>
                  <span className="testimonial-role">{item.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <CarouselControls
          targetId="testimonials-track"
          count={testimonials.items.length}
          previousLabel={testimonials.previous}
          nextLabel={testimonials.next}
        />
      </div>
    </Section>
  );
}
