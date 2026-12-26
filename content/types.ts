export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fa";

export const sectionIds = [
  "hero",
  "about",
  "services",
  "expertise",
  "works",
  "process",
  "why-novix",
  "testimonials",
  "faq",
  "contact",
] as const;
export type SectionId = (typeof sectionIds)[number];

export type IconName =
  | "brand"
  | "design"
  | "web"
  | "mobile"
  | "software"
  | "support"
  | "team"
  | "globe"
  | "gauge"
  | "eye"
  | "handshake"
  | "mail"
  | "phone"
  | "whatsapp"
  | "telegram"
  | "cloud"
  | "award"
  | "layers";

export type ServiceId = "brand" | "uiux" | "web" | "mobile" | "software" | "support";

export interface NavLink {
  label: string;
  target: SectionId;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  services: string[];
  technologies: string[];
  monogram: string;
  palette: "amber" | "champagne" | "bronze" | "onyx" | "rose" | "ivory";
}

export interface Dictionary {
  locale: Locale;
  dir: "rtl" | "ltr";
  meta: {
    siteName: string;
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  a11y: {
    skipToContent: string;
    mainNav: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    logoHome: string;
    scrollCue: string;
    externalLink: string;
    close: string;
    required: string;
  };
  nav: {
    items: NavLink[];
    cta: string;
    otherLanguageLabel: string;
  };
  sectionLabels: Record<SectionId, string>;
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    intro: string;
    mission: string;
    imageAlt: string;
    pillars: { title: string; text: string }[];
    stats: { value: string; label: string; icon: IconName }[];
  };
  services: {
    title: string;
    intro: string;
    discuss: string;
    items: { id: ServiceId; icon: IconName; title: string; description: string; tags: string[] }[];
  };
  expertise: {
    title: string;
    intro: string;
    toolsLabel: string;
    groups: { name: string; icon: IconName; technologies: string[] }[];
    highlights: { icon: IconName; title: string; text: string }[];
  };
  works: {
    title: string;
    intro: string;
    viewDetails: string;
    labels: {
      challenge: string;
      solution: string;
      result: string;
      services: string;
      technologies: string;
      previous: string;
      next: string;
      year: string;
      counter: string;
    };
    projects: Project[];
  };
  process: {
    title: string;
    intro: string;
    steps: { number: string; title: string; description: string; deliverables: string[] }[];
  };
  why: {
    title: string;
    intro: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  testimonials: {
    title: string;
    previous: string;
    next: string;
    items: { quote: string; name: string; role: string }[];
  };
  faq: {
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
  };
  contact: {
    title: string;
    titleAccent: string;
    text: string;
    availability: string;
    responseLabel: string;
    responseValue: string;
    formTitle: string;
    directTitle: string;
    channels: { email: string; phone: string; whatsapp: string; telegram: string };
    form: {
      name: string;
      email: string;
      phone: string;
      company: string;
      service: string;
      budget: string;
      message: string;
      messagePlaceholder: string;
      notSure: string;
      consentPrefix: string;
      consentLink: string;
      consentSuffix: string;
      submit: string;
      sending: string;
      budgetRanges: string[];
      errors: {
        required: string;
        name: string;
        email: string;
        phone: string;
        messageShort: string;
        messageLong: string;
        consent: string;
        summary: string;
      };
      success: string;
      failure: string;
      rateLimited: string;
    };
  };
  footer: {
    tagline: string;
    exploreTitle: string;
    contactTitle: string;
    privacy: string;
    backToTop: string;
    rights: string;
    quickLinks: NavLink[];
  };
  privacy: {
    title: string;
    updated: string;
    sections: { heading: string; body: string }[];
  };
  notFound: {
    title: string;
    text: string;
    button: string;
  };
}
