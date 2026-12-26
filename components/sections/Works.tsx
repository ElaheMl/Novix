import type { Dictionary } from "@/content/types";
import { Section, SectionHeading } from "../Section";
import { WorksGallery } from "../WorksGallery";

export function Works({ dict }: { dict: Dictionary }) {
  const { works } = dict;
  return (
    <Section id="works">
      <div className="container">
        <SectionHeading
          id="works"
          locale={dict.locale}
          label={dict.sectionLabels.works}
          title={works.title}
          intro={works.intro}
        />
        <WorksGallery works={works} closeLabel={dict.a11y.close} locale={dict.locale} />
      </div>
    </Section>
  );
}
