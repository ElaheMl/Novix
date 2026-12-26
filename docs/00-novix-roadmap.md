# NOVIX Website — Project Roadmap

| | |
|---|---|
| Document | Project roadmap (all phases) |
| Version | 1.0 — Draft for approval |
| Date | 26 Dec 2026 |
| Status | Approved (26 Dec 2026). Phase 1 complete; Phase 2 in progress. |

## Fixed constraints (apply to every phase)

1. The website is a **single page** per language, built from the agreed **12 sections**, in this order:
   1. Header and Navigation
   2. Hero
   3. About NOVIX
   4. Services Overview
   5. Technologies & Expertise
   6. Selected Works
   7. Our Process
   8. Why NOVIX
   9. Testimonials
   10. FAQ
   11. Final CTA
   12. Footer
2. Two languages: **Persian (right-to-left, default)** and **English (left-to-right)**, with equal quality and the same sections.
3. Every navigation link is a **smooth-scroll anchor** to a section of the homepage. No navigation link opens another page.
4. Visual direction: **luxurious, premium, black and gold**, matching the official NOVIX logo (`docs/brand/novix-logo-gold.png`).
5. Work proceeds **one phase at a time**. A phase starts only after the previous phase has been reviewed and approved.

## Phase overview

| # | Phase | Main output |
|---|---|---|
| 1 | Discovery, Strategy & Product Specification | Approved specification of what will be built |
| 2 | Content Strategy & Bilingual Copywriting | Final Persian and English copy, plus collected assets |
| 3 | Brand Refinement & Visual Direction | Style guide and chosen visual direction |
| 4 | UX Wireframes & Interaction Prototype | Approved page layout and behavior |
| 5 | High-Fidelity UI Design & Design System | Final designs and design system in Figma |
| 6 | Technical Architecture & Project Setup | Confirmed stack, repository, staging skeleton |
| 7 | Foundation Development | Working page shell, navigation and CMS |
| 8 | Section Development & Content Integration | Complete homepage with real content on staging |
| 9 | Motion & Premium Polish | Final animations and premium feel |
| 10 | QA, Accessibility, Performance & SEO | Launch-ready, fully tested build |
| 11 | Launch | Live website and handover |
| 12 | Post-Launch Care & Growth | Stabilization, measurement, improvement plan |

---

## Phase 1 — Discovery, Strategy & Product Specification

**Main objective:** Turn the agreed idea into a complete, unambiguous specification: goals, audience, scope, page structure, navigation behavior, bilingual rules, the content of each section, the CMS content model, quality requirements, and a log of every decision.

**Key tasks and activities**
- Write the project brief: goals, audiences, success measures.
- Define the scope (in and out) for version 1.
- Define the page structure, anchor IDs and menu.
- Specify the smooth-scroll, scroll-spy and language-switch behavior.
- Define the Persian/English and right-to-left/left-to-right rules.
- Specify each of the 12 sections: purpose, content fields, limits, behavior.
- Define the CMS content model and the contact form.
- Set quality targets: performance, accessibility, SEO, security, privacy.
- Propose the technology direction (confirmed in Phase 6).
- List the content and assets NOVIX must supply, the risks, and all decisions.

**Expected deliverables:** `docs/01-phase-1-discovery-and-specification.md` and this roadmap.

**Dependencies:** None. Builds on the agreements made in the earlier planning conversation.

**Approval criteria**
- You approve, change or reject every decision marked "Proposed".
- No open question remains that would block content writing.
- The section list, anchor IDs and menu are frozen.

---

## Phase 2 — Content Strategy & Bilingual Copywriting

**Main objective:** Write all real content in both languages before any design work, so the design is built around real text instead of placeholder text.

**Key tasks and activities**
- Define the tone of voice for Persian and for English, written natively in each language rather than translated word for word.
- Write the key messages and value proposition.
- Write the copy for all 12 sections in both languages, within the character limits from Phase 1.
- Write the microcopy: buttons, form labels, error and success messages, screen-reader labels, the 404 page and the privacy notice.
- Write the SEO title, description and social-sharing text for each language.
- Create a glossary of terms so translations stay consistent.
- Collect assets: project images, testimonials with written permission, verified stats, logos.

**Expected deliverables**
- A bilingual copy deck with Persian and English side by side.
- A microcopy sheet and an SEO metadata sheet.
- A glossary.
- An asset inventory showing what has been received and what is still missing.

**Dependencies:** Phase 1 section specifications, character limits and content model.

**Approval criteria**
- You approve all copy in both languages.
- A native speaker has proofread each language.
- All copy fits the character limits.
- Required assets have been received, or placeholders have been explicitly agreed.
- Permission for every testimonial and project has been confirmed.

---

## Phase 3 — Brand Refinement & Visual Direction

**Main objective:** Turn "luxurious and premium" into a concrete visual language that looks equally strong in Persian and English.

**Key tasks and activities**
- Audit the existing (partial) brand.
- Refine the logo and create its variants: full, symbol-only, single-color, and light and dark backgrounds. Decide whether a Persian wordmark is needed.
- Define a color palette that meets accessibility contrast rules.
- Pair a Persian typeface with an English typeface, and check their licenses and costs.
- Set the iconography, photography and art-direction style.
- Write the motion principles (speed, easing, character).
- Present 2–3 style tiles, each shown in both languages.

**Expected deliverables:** A style guide, final logo files, the chosen style tile, and a font license list with costs.

**Dependencies:** Phase 1 (positioning and audience) and Phase 2 (tone of voice and real headlines for the style tiles). It may run in parallel with Phase 2 if you approve that.

**Approval criteria**
- One visual direction has been chosen.
- Fonts are licensed, or their cost has been approved.
- The palette passes WCAG AA contrast.

---

## Phase 4 — UX Wireframes & Interaction Prototype

**Main objective:** Fix the layout, story flow and behavior of the single page before visual polish.

**Key tasks and activities**
- Draw low-fidelity wireframes of all 12 sections for desktop and mobile, in right-to-left (Persian) and left-to-right (English).
- Define the header states: transparent, solid and the mobile menu.
- Define the scroll-spy and anchor behavior, the project detail dialog, the FAQ accordion and the form states.
- Build a clickable prototype.
- Run a quick usability check with 3–5 people.

**Expected deliverables:** Wireframes in Figma, a clickable prototype, and interaction notes.

**Dependencies:** Phase 1 (specs) and Phase 2 (real copy). The Phase 3 visual style is not required, because wireframes are grey-box.

**Approval criteria**
- The layout and flow of every section are approved in both reading directions.
- No interaction questions remain open.

---

## Phase 5 — High-Fidelity UI Design & Design System

**Main objective:** Produce the final, production-ready visual design.

**Key tasks and activities**
- Define the design tokens: colors, a type scale for each language, spacing, radii, shadows and motion values.
- Build the component library with all states: hover, focus, active, disabled and error.
- Design the full homepage in Persian and English for desktop, tablet and mobile.
- Design the signature hero moment.
- Write the detailed motion specification.
- Run an accessibility review of the designs.
- Prepare the developer handoff: exported assets and SVG icons.

**Expected deliverables:** A Figma design system, the final page designs, the motion specification, and the handoff package.

**Dependencies:** Phases 3 and 4.

**Approval criteria**
- The final designs are approved in both languages on every screen size.
- Contrast, focus states and touch-target sizes pass review.

---

## Phase 6 — Technical Architecture & Project Setup

**Main objective:** Confirm the technology stack and set up a solid, production-grade foundation.

**Key tasks and activities**
- Confirm the framework, CMS, database, hosting, email delivery and analytics, taking into account whether services are reachable from Iran.
- Write the architecture document: language routing, right-to-left and left-to-right handling, the anchor and scroll approach, and how forms are processed.
- Set up the repository structure, coding standards and code-quality tooling.
- Set up local, staging and production environments, with automated build and deployment.
- Set the security baseline.
- Deploy an empty `/fa` and `/en` skeleton to staging.

**Expected deliverables:** An architecture document, an initialized repository, and a staging URL with the bilingual skeleton.

**Dependencies:** Phase 1 (requirements) and Phase 5 (component structure). It may start after Phase 4 if you approve that.

**Approval criteria**
- You approve the stack, hosting and recurring costs.
- The staging skeleton loads in both languages with the correct reading direction.

---

## Phase 7 — Foundation Development

**Main objective:** Build the shared foundation that every section uses.

**Key tasks and activities**
- Implement the design tokens and global styles in a way that works in both directions.
- Self-host the fonts and trim them to the characters needed.
- Build the layout grid.
- Build the header, menu, scroll-spy, smooth scrolling and mobile menu.
- Build the language switcher so it keeps the current section.
- Build the footer and a shared section wrapper.
- Set up the CMS content types and a bilingual editing interface, with seed content.

**Expected deliverables:** A working page shell on staging with navigation over placeholder sections, and a CMS containing every content type.

**Dependencies:** Phases 5 and 6.

**Approval criteria**
- The navigation passes all acceptance tests in the Phase 1 document.
- Editors can enter Persian and English content.

---

## Phase 8 — Section Development & Content Integration

**Main objective:** Build sections 2–11, connect them to the CMS and fill them with real content.

**Key tasks and activities**
- Build each section in page order.
- Build the project detail dialog, the FAQ accordion and the testimonials.
- Build the contact form end to end: validation, spam protection, email notification and storage.
- Enter the final content.
- Add the SEO metadata and structured data.

**Expected deliverables:** The complete homepage in Persian and English on staging, with a working contact form.

**Dependencies:** Phase 7, and the final copy and assets from Phase 2.

**Approval criteria**
- Every section matches the design in both languages.
- The form works end to end.
- The content is complete.

---

## Phase 9 — Motion & Premium Polish

**Main objective:** Add the motion and detail that make the site feel luxurious, without hurting speed or accessibility.

**Key tasks and activities**
- Build the hero signature moment.
- Add scroll-triggered reveals, micro-interactions and dialog transitions.
- Add count-up stats.
- Tune the smooth scrolling.
- Provide a reduced-motion alternative for every effect.
- Check performance after each effect is added.

**Expected deliverables:** A polished build on staging and a recorded motion walkthrough.

**Dependencies:** Phase 8 and the Phase 5 motion specification.

**Approval criteria**
- You approve the overall feel.
- The performance budgets are still met.
- Reduced-motion mode has been verified.

---

## Phase 10 — QA, Accessibility, Performance & SEO

**Main objective:** Bring the site to launch quality.

**Key tasks and activities**
- Test on the agreed browsers and devices.
- Review every section in right-to-left and left-to-right.
- Audit against WCAG 2.2 AA: keyboard use, screen readers and contrast.
- Check Core Web Vitals.
- Validate the SEO setup: language alternates (`hreflang`), structured data and social previews.
- Check the security headers and test the form against abuse.
- Have native speakers proofread the live text.
- Fix the bugs found.

**Expected deliverables**
- A QA report, an accessibility report, a performance report and an SEO checklist.
- No open critical or major bugs.

**Dependencies:** Phase 9.

**Approval criteria**
- All Phase 1 quality targets are met.
- You sign off on staging as the launch candidate.

---

## Phase 11 — Launch

**Main objective:** Go live safely.

**Key tasks and activities**
- Set up the domain, DNS and SSL.
- Deploy to production.
- Turn on live analytics.
- Register with Google Search Console and Bing Webmaster Tools.
- Set up backups and uptime monitoring.
- Run smoke tests after launch and prepare a rollback plan.
- Train the editors and hand over the documentation.

**Expected deliverables:** The live site, a completed launch checklist, an editor guide, and credentials handed over securely.

**Dependencies:** Phase 10.

**Approval criteria**
- The live site passes the smoke tests.
- You confirm the launch.

---

## Phase 12 — Post-Launch Care & Growth

**Main objective:** Stabilize the site, measure results and keep improving.

**Key tasks and activities**
- Fix bugs during a 30-day stabilization period.
- Monitor analytics and form conversion.
- Add new projects and testimonials through the CMS.
- Monitor SEO.
- Keep an improvement backlog and review it quarterly.
- Consider future scope, such as case-study pages or a blog. That would change the single-page rule, so it would need your decision.

**Expected deliverables:** A 30-day report, an improvement backlog and a maintenance plan.

**Dependencies:** Phase 11.

**Approval criteria:** The 30-day report has been reviewed and the next priorities are agreed.
