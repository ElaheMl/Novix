import { sectionIds, type Locale, type SectionId } from "@/content/types";
import { toLocaleDigits } from "@/lib/digits";

interface SectionProps {
  id: SectionId;
  className?: string;
  children: React.ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} data-section tabIndex={-1} aria-labelledby={`${id}-title`} className={`section ${className ?? ""}`}>
      {children}
    </section>
  );
}

interface HeadingProps {
  id: SectionId;
  locale: Locale;
  label: string;
  title: string;
  intro?: string;
  align?: "start" | "center";
}

export function SectionHeading({ id, locale, label, title, intro, align = "start" }: HeadingProps) {
  const number = toLocaleDigits(String(sectionIds.indexOf(id)).padStart(2, "0"), locale);
  return (
    <div className={`section-heading reveal reveal-heading align-${align}`}>
      <p className="section-label">
        <span className="section-number">{number}</span>
        <span className="section-rule" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}
