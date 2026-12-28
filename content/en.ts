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
      "We are with you at every stage of your business's digital development, from shaping the idea to delivering expert solutions.\nA lasting partner on your path to business growth and progress.",
    primaryCta: "Start a Project",
    secondaryCta: "View Our Work",
  },
  about: {
    title: "About NOVIX",
    intro:
      "NOVIX is a specialized studio for the design, development and programming of digital products. Backed by more than 10 years of experience and a team of designers and software engineers, we help businesses turn their ideas into professional, efficient and scalable products.\n\nOur commitment at NOVIX goes beyond delivering a project. We hold ourselves responsible for quality, precision in execution, honoring our agreements and the value we create for your business. Our goal is not simply to build a product; it is to create a dependable experience of working together and a result you can confidently rely on.",
    mission: "Our mission is to create valuable digital products that drive the growth and transformation of businesses.",
    imageAlt: "The NOVIX workspace in golden light, with a laptop on the desk and a digital globe behind it",
    pillars: [
      { title: "Quality", text: "Quality is our standard, from the first design detail to the final moment of delivery." },
      {
        title: "Expertise",
        text: "We bring technical knowledge and creative vision together to turn ideas into effective solutions.",
      },
      {
        title: "Commitment",
        text: "We honor our agreements, timelines and quality of execution, and stay beside your business throughout development.",
      },
    ],
    stats: [
      { value: "10+", label: "Years of experience", icon: "award" },
      { value: "120+", label: "Projects delivered", icon: "layers" },
      { value: "100", label: "Brands", icon: "team" },
      { value: "20+", label: "Areas of expertise", icon: "globe" },
    ],
  },
  services: {
    title: "Services",
    intro: "Entrust our team with everything you need to grow and develop your brand.",
    discuss: "Discuss this service",
    items: [
      {
        id: "web",
        icon: "web",
        title: "Website Design & Development",
        description:
          "Professional, fast and user-friendly websites that showcase your brand identity, earn your customers' trust and help your business grow.",
        tags: ["Corporate websites", "Online stores", "Custom platforms", "Landing pages"],
      },
      {
        id: "mobile",
        icon: "mobile",
        title: "Mobile App Design & Development",
        description:
          "Smart, practical apps for iOS and Android with a smooth user experience, powerful performance and room to grow.",
        tags: ["iOS apps", "Android apps", "Cross-platform apps", "UI/UX design"],
      },
      {
        id: "seo",
        icon: "gauge",
        title: "SEO & Digital Growth",
        description:
          "Increase your business's visibility on Google and intelligent search engines, attract the right audience and turn online traffic into real customers.",
        tags: ["Technical SEO", "On-page SEO", "Content strategy", "Answer engine optimization", "AI search optimization"],
      },
      {
        id: "brand",
        icon: "brand",
        title: "Brand Strategy & Visual Identity",
        description:
          "A unique and lasting identity for your brand, from strategy and positioning to logo design and a complete visual identity system.",
        tags: ["Brand strategy", "Brand identity", "Logo design", "Brand guidelines"],
      },
      {
        id: "ai",
        icon: "layers",
        title: "AI Solutions & Business Automation",
        description:
          "Smarter business processes through artificial intelligence, intelligent assistants and automated operations that boost productivity and reduce costs.",
        tags: ["AI integration", "AI agents", "Intelligent chatbots", "Workflow automation"],
      },
      {
        id: "software",
        icon: "software",
        title: "Custom Software & Digital Solutions",
        description:
          "Custom software tailored to your business needs, from online platforms and management systems to complex, integrated solutions.",
        tags: ["Custom software", "Software platforms", "CRM & ERP systems", "System & API integration"],
      },
    ],
  },
  expertise: {
    title: "Our Standards",
    intro: "On every project, we go beyond expectations and maintain quality at every stage of development.",
    technologies: [
      "Web Development",
      "Mobile App Development",
      "SEO & Digital Growth",
      "Brand Strategy & Identity",
      "AI & Business Automation",
      "Custom Software Development",
    ],
    highlights: [
      {
        icon: "gauge",
        title: "Quality & Precision",
        text: "Quality is our standard, from the first design detail to the final moment of delivery.",
      },
      {
        icon: "globe",
        title: "Expertise & Innovation",
        text: "We bring technical knowledge and creative vision together to turn ideas into effective solutions.",
      },
      {
        icon: "eye",
        title: "Commitment & Trust",
        text: "We honor our agreements, timelines and quality of execution, and stay beside your business throughout development.",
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
          "It was important for us to find a team that would do more than just execute the project and would truly care about understanding our needs and goals. Thank you so much for all your hard work. You're the best.",
        name: "Sara Ahmadi",
        role: "Founder, Saffron House",
      },
      {
        quote:
          "NOVIX turned what we had in mind into reality with precision and quality. Working with this team was a great experience for us.",
        name: "Reza Karimi",
        role: "Operations Director, Kavir Logistics",
      },
      {
        quote:
          "Ever since you designed our brand's website, our sales have grown a lot, without any hassle on our side. I wish I had found you sooner. You're amazing.",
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
