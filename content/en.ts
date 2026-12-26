import type { Dictionary } from "./types";

// Stats, projects and testimonials are SAMPLE content until NOVIX supplies real, approved material.
const en: Dictionary = {
  locale: "en",
  dir: "ltr",
  meta: {
    siteName: "NOVIX",
    title: "NOVIX | Design & Software Development Studio",
    description:
      "NOVIX is a premium design and software studio crafting brand identities, websites, mobile apps and custom software with precision.",
    ogTitle: "NOVIX — Distinctive digital experiences",
    ogDescription: "Design and software, crafted with precision.",
  },
  a11y: {
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchLanguage: "Switch to Persian",
    logoHome: "NOVIX, back to top",
    scrollCue: "Scroll to learn more",
    externalLink: "(opens in a new tab)",
    close: "Close",
    required: "Required",
  },
  nav: {
    items: [
      { label: "About", target: "about" },
      { label: "Services", target: "services" },
      { label: "Expertise", target: "expertise" },
      { label: "Works", target: "works" },
      { label: "Process", target: "process" },
      { label: "FAQ", target: "faq" },
    ],
    cta: "Start a Project",
    otherLanguageLabel: "فا",
  },
  sectionLabels: {
    hero: "Home",
    about: "About",
    services: "Services",
    expertise: "Expertise",
    works: "Works",
    process: "Process",
    "why-novix": "Why NOVIX",
    testimonials: "Testimonials",
    faq: "FAQ",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Design & Software Studio",
    headline: "Distinctive digital experiences,",
    headlineAccent: "crafted with precision.",
    subheadline:
      "NOVIX is a design and software studio. We create brands, websites and digital products for companies that refuse to settle for ordinary.",
    primaryCta: "Start a Project",
    secondaryCta: "View Our Work",
  },
  about: {
    title: "About NOVIX",
    intro:
      "NOVIX brings designers and engineers together in one focused studio. We believe a digital product should feel as considered as it looks: every detail intentional, every interaction precise. From the first strategy session to launch and beyond, we work as an extension of your team, creating work that earns trust and lasts.",
    mission: "Our mission is to give ambitious brands digital products worthy of their vision.",
    imageAlt: "The NOVIX workspace in golden light, with a laptop on the desk and a digital globe behind it",
    pillars: [
      { title: "Precision", text: "Every pixel and every line of code is intentional." },
      { title: "Craft", text: "We treat your product with the care of a handmade, valuable piece of work." },
      { title: "Partnership", text: "We stay beside you from the first idea to long after launch." },
    ],
    stats: [
      { value: "8+", label: "Years of experience", icon: "award" },
      { value: "120+", label: "Projects delivered", icon: "layers" },
      { value: "60+", label: "Clients", icon: "team" },
      { value: "12", label: "Industries served", icon: "globe" },
    ],
  },
  services: {
    title: "Services",
    intro: "End-to-end design and development, delivered by one team with one standard of quality.",
    discuss: "Discuss this service",
    items: [
      {
        id: "brand",
        icon: "brand",
        title: "Brand Identity & Strategy",
        description:
          "Positioning, logo systems and brand guidelines that give your business a distinct, premium presence.",
        tags: ["Brand strategy", "Logo design", "Visual identity", "Brand guidelines"],
      },
      {
        id: "uiux",
        icon: "design",
        title: "UI/UX & Product Design",
        description:
          "Research-led interfaces that are intuitive to use and beautiful to look at, from wireframes to complete design systems.",
        tags: ["User research", "Wireframing", "Prototyping", "Design systems"],
      },
      {
        id: "web",
        icon: "web",
        title: "Website Design & Development",
        description:
          "Fast, secure, multilingual websites with refined motion and a content panel your team can manage with ease.",
        tags: ["Corporate websites", "Landing pages", "CMS", "SEO"],
      },
      {
        id: "mobile",
        icon: "mobile",
        title: "Mobile App Development",
        description:
          "High-quality iOS and Android apps, designed for real users and built to grow with your business.",
        tags: ["iOS", "Android", "Cross-platform", "App store launch"],
      },
      {
        id: "software",
        icon: "software",
        title: "Custom Software & Web Apps",
        description:
          "Dashboards, platforms and internal tools engineered around your workflow, with clean architecture and room to grow.",
        tags: ["Web apps", "Dashboards", "API integration", "Cloud"],
      },
      {
        id: "support",
        icon: "support",
        title: "Support & Growth",
        description: "Ongoing maintenance, performance monitoring and continuous improvement after launch.",
        tags: ["Maintenance", "Monitoring", "Optimization"],
      },
    ],
  },
  expertise: {
    title: "Technologies & Expertise",
    intro: "We choose proven, modern tools for every project, never trends for their own sake.",
    toolsLabel: "tools",
    groups: [
      { name: "Design", icon: "design", technologies: ["Figma", "Adobe Creative Cloud", "Blender"] },
      { name: "Frontend", icon: "web", technologies: ["React", "Next.js", "TypeScript", "GSAP"] },
      { name: "Backend", icon: "software", technologies: ["Node.js", "PostgreSQL", "Payload CMS", "REST & GraphQL"] },
      { name: "Mobile", icon: "mobile", technologies: ["React Native", "Flutter", "Swift"] },
      { name: "Cloud & DevOps", icon: "cloud", technologies: ["Docker", "CI/CD", "Linux", "CDN"] },
    ],
    highlights: [
      {
        icon: "gauge",
        title: "Performance first",
        text: "Sites and apps engineered to load fast and stay fast.",
      },
      {
        icon: "globe",
        title: "Bilingual by nature",
        text: "Deep experience building products that work flawlessly in Persian and English.",
      },
      {
        icon: "eye",
        title: "Accessible by design",
        text: "Interfaces everyone can use, built to international accessibility standards.",
      },
    ],
  },
  works: {
    title: "Selected Works",
    intro: "A selection of projects where strategy, design and engineering came together.",
    viewDetails: "View project",
    labels: {
      challenge: "The Challenge",
      solution: "Our Solution",
      result: "The Result",
      services: "Services",
      technologies: "Technologies",
      previous: "Previous project",
      next: "Next project",
      year: "Year",
      counter: "Project {n} of {total}",
    },
    projects: [
      {
        slug: "orbit-pay",
        title: "Orbit Pay",
        client: "Orbit Financial",
        category: "Fintech · Mobile App",
        year: "2025",
        summary: "A premium payments app that makes everyday finance feel effortless.",
        challenge:
          "Orbit needed a payments app that felt trustworthy to first-time users while offering the depth that power users expect.",
        solution:
          "We designed a calm, card-based interface with clear hierarchy, then built it cross-platform with bank-grade security patterns.",
        result: "A launch-ready app with a consistent experience across iOS and Android and a design system for future features.",
        services: ["UI/UX & Product Design", "Mobile App Development"],
        technologies: ["Figma", "React Native", "Node.js"],
        monogram: "O",
        palette: "amber",
      },
      {
        slug: "saffron-house",
        title: "Saffron House",
        client: "Saffron House Hotels",
        category: "Hospitality · Brand & Website",
        year: "2025",
        summary: "A refined identity and booking website for a boutique hotel group.",
        challenge:
          "A boutique hotel group wanted a brand that reflected Persian heritage with a contemporary, international feel.",
        solution:
          "We created a heritage-inspired identity and a bilingual website with immersive imagery and a seamless booking path.",
        result: "A cohesive brand across every touchpoint and a website that presents the group equally well to local and international guests.",
        services: ["Brand Identity & Strategy", "Website Design & Development"],
        technologies: ["Figma", "Next.js", "Payload CMS"],
        monogram: "S",
        palette: "champagne",
      },
      {
        slug: "kavir-logistics",
        title: "Kavir Logistics",
        client: "Kavir Logistics Co.",
        category: "Logistics · Web Platform",
        year: "2024",
        summary: "A shipment management platform built around real operations.",
        challenge:
          "Operations teams were tracking shipments across spreadsheets and phone calls, with no single source of truth.",
        solution:
          "We mapped the real workflow and built a web platform with live dashboards, role-based access and integrations.",
        result: "One shared view of every shipment, fewer manual steps, and a foundation the team can extend.",
        services: ["Custom Software & Web Apps"],
        technologies: ["React", "Node.js", "PostgreSQL", "Docker"],
        monogram: "K",
        palette: "bronze",
      },
      {
        slug: "lumen-academy",
        title: "Lumen Academy",
        client: "Lumen Academy",
        category: "Education · UI/UX",
        year: "2024",
        summary: "A learning experience designed for focus and clarity.",
        challenge: "An online academy needed to reduce course drop-off and make its learning platform easier to navigate.",
        solution: "We researched learner journeys and redesigned the platform around progress, focus and clear next steps.",
        result: "A clearer learning path and a complete design system ready for the academy's development team.",
        services: ["UI/UX & Product Design"],
        technologies: ["Figma", "Design systems"],
        monogram: "L",
        palette: "ivory",
      },
      {
        slug: "atelier-noir",
        title: "Atelier Noir",
        client: "Atelier Noir",
        category: "Fashion · E-commerce",
        year: "2025",
        summary: "An editorial online store for a luxury fashion label.",
        challenge: "A luxury label wanted an online store that felt like its boutiques: quiet, editorial and exclusive.",
        solution: "We designed an editorial shopping experience with refined motion and a fast, headless storefront.",
        result: "A store that matches the label's premium positioning and is simple for the team to update.",
        services: ["Website Design & Development", "Brand Identity & Strategy"],
        technologies: ["Next.js", "TypeScript", "GSAP"],
        monogram: "A",
        palette: "onyx",
      },
      {
        slug: "mehr-clinic",
        title: "Mehr Clinic",
        client: "Mehr Clinic",
        category: "Healthcare · Booking System",
        year: "2024",
        summary: "Online appointments that patients and staff actually enjoy using.",
        challenge: "Patients struggled to book appointments by phone, and staff spent hours managing schedules manually.",
        solution: "We built a bilingual booking system with reminders and a simple scheduling dashboard for staff.",
        result: "Easier booking for patients and a calmer, more organized day for the clinic team.",
        services: ["Custom Software & Web Apps", "UI/UX & Product Design"],
        technologies: ["Next.js", "Node.js", "PostgreSQL"],
        monogram: "M",
        palette: "rose",
      },
    ],
  },
  process: {
    title: "Our Process",
    intro: "A clear, collaborative path from the first conversation to launch, and beyond.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description:
          "We learn about your business, goals, audience and competitors, and define what success looks like.",
        deliverables: ["Kick-off workshop", "Research", "Goals"],
      },
      {
        number: "02",
        title: "Strategy",
        description: "We shape the structure, content and technical plan, with a clear scope, timeline and budget.",
        deliverables: ["Information architecture", "Scope", "Roadmap"],
      },
      {
        number: "03",
        title: "Design",
        description:
          "We design the experience and visual identity, refining it with you until every detail is right.",
        deliverables: ["Wireframes", "UI design", "Prototype"],
      },
      {
        number: "04",
        title: "Develop",
        description: "We build with clean, tested code and share progress with you at every milestone.",
        deliverables: ["Front-end", "Back-end", "Quality testing"],
      },
      {
        number: "05",
        title: "Launch & Support",
        description: "We launch carefully, then monitor, maintain and improve as your business grows.",
        deliverables: ["Deployment", "Monitoring", "Continuous improvement"],
      },
    ],
  },
  why: {
    title: "Why NOVIX",
    intro: "What our clients value most about working with us.",
    items: [
      {
        icon: "team",
        title: "One team, concept to code",
        text: "No hand-offs between agencies. One team owns the result from the first idea to the final line of code.",
      },
      {
        icon: "globe",
        title: "Local insight, global standard",
        text: "We understand the Iranian market and build to international quality standards.",
      },
      {
        icon: "gauge",
        title: "Measurable quality",
        text: "Speed, accessibility and stability are measured, not just promised.",
      },
      {
        icon: "eye",
        title: "Transparent collaboration",
        text: "Clear scope, honest timelines and regular updates. You always know where things stand.",
      },
      {
        icon: "handshake",
        title: "Partnership beyond launch",
        text: "We stay with you after launch to support, improve and grow your product.",
      },
    ],
  },
  testimonials: {
    title: "What Our Clients Say",
    previous: "Previous testimonial",
    next: "Next testimonial",
    items: [
      {
        quote:
          "NOVIX understood our brand better than we could explain it. The result feels premium in every detail, in both languages.",
        name: "Sara Ahmadi",
        role: "Founder, Saffron House",
      },
      {
        quote:
          "Clear process, honest timelines and an exceptional final product. Our team finally has one platform it enjoys using.",
        name: "Reza Karimi",
        role: "Operations Director, Kavir Logistics",
      },
      {
        quote:
          "From the first workshop to launch, the team was precise and calm. The app has raised the standard for our whole company.",
        name: "Daniel Moore",
        role: "Product Lead, Orbit Financial",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    intro: "Everything you need to know before we start working together.",
    items: [
      {
        question: "How much does a project cost?",
        answer:
          "Every project is different, so pricing depends on scope, complexity and timeline. After a short discovery call, we send you a clear, itemized proposal.",
      },
      {
        question: "How long does a project take?",
        answer:
          "A brand identity or website usually takes 4–8 weeks; larger applications take 3–6 months. You receive a detailed timeline before we begin.",
      },
      {
        question: "How do we get started?",
        answer:
          "Send us a message using the form below. We'll arrange a short call to understand your goals, then share a proposal covering scope, timeline and cost.",
      },
      {
        question: "Who owns the design and code?",
        answer:
          "You do. Once the project is paid in full, all design files, source code and project assets are transferred to you.",
      },
      {
        question: "Do you offer support after launch?",
        answer:
          "Yes. Every project includes a support period after launch, and we offer ongoing maintenance plans for updates, monitoring and improvements.",
      },
      {
        question: "Do you work with clients outside Iran?",
        answer:
          "Yes. We work remotely with clients around the world, communicate in English or Persian, and schedule meetings to suit your time zone.",
      },
      {
        question: "How many revisions are included?",
        answer:
          "Each design stage includes agreed rounds of revisions. We define this in the proposal, so there are no surprises.",
      },
      {
        question: "Will you sign an NDA?",
        answer: "Of course. We are happy to sign a non-disclosure agreement before you share any project details.",
      },
    ],
    ctaTitle: "Still have questions?",
    ctaText: "We're happy to talk through your project and answer anything before you decide.",
    ctaButton: "Ask us directly",
  },
  contact: {
    title: "Let's create",
    titleAccent: "something exceptional.",
    text: "Tell us about your project. We'll reply within one business day with the next steps.",
    availability: "Now accepting new projects",
    responseLabel: "Typical response time",
    responseValue: "Within one business day",
    formTitle: "Tell us about your project",
    directTitle: "Reach us directly",
    channels: { email: "Email", phone: "Phone", whatsapp: "WhatsApp", telegram: "Telegram" },
    form: {
      name: "Full name",
      email: "Email",
      phone: "Phone (optional)",
      company: "Company (optional)",
      service: "Service of interest",
      budget: "Budget range",
      message: "Your message",
      messagePlaceholder: "Tell us about your project, goals and timeline.",
      notSure: "Not sure yet",
      consentPrefix: "I agree to the ",
      consentLink: "Privacy Notice",
      consentSuffix: ".",
      submit: "Send Message",
      sending: "Sending…",
      budgetRanges: ["Under $5,000", "$5,000 – $15,000", "$15,000 – $40,000", "Over $40,000"],
      errors: {
        required: "This field is required.",
        name: "Please enter your full name.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        messageShort: "Please write at least 20 characters.",
        messageLong: "Please keep your message under 2,000 characters.",
        consent: "Please accept the Privacy Notice to continue.",
        summary: "Please correct the highlighted fields.",
      },
      success: "Thank you. Your message has been received, and we'll be in touch within one business day.",
      failure: "Something went wrong and your message wasn't sent. Please try again, or email us directly.",
      rateLimited: "Too many attempts. Please wait a few minutes and try again.",
    },
  },
  footer: {
    tagline: "Design and software, crafted with precision.",
    exploreTitle: "Explore",
    contactTitle: "Contact",
    privacy: "Privacy Notice",
    backToTop: "Back to top",
    rights: "All rights reserved.",
    quickLinks: [
      { label: "About", target: "about" },
      { label: "Services", target: "services" },
      { label: "Expertise", target: "expertise" },
      { label: "Works", target: "works" },
      { label: "Process", target: "process" },
      { label: "Why NOVIX", target: "why-novix" },
      { label: "Testimonials", target: "testimonials" },
      { label: "FAQ", target: "faq" },
      { label: "Contact", target: "contact" },
    ],
  },
  privacy: {
    title: "Privacy Notice",
    updated: "Last updated: December 2026",
    sections: [
      {
        heading: "What we collect",
        body: "The details you enter in the contact form: your name and email, and optionally your phone, company, service, budget and message. We also collect anonymous visit statistics that use no cookies and cannot identify you.",
      },
      { heading: "Why", body: "Only to reply to your enquiry and to improve this website." },
      { heading: "How long", body: "Contact messages are kept for 12 months, then deleted." },
      {
        heading: "Sharing",
        body: "We never sell your data. It is processed only by the services that host this website and deliver our email.",
      },
      {
        heading: "Your rights",
        body: "You can ask us to see, correct or delete your data at any time by emailing us.",
      },
    ],
  },
  notFound: {
    title: "Page not found",
    text: "The page you're looking for doesn't exist. Everything about NOVIX is on our homepage.",
    button: "Back to homepage",
  },
};

export default en;
