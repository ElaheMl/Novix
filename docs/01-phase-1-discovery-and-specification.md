# Phase 1 — Discovery, Strategy & Product Specification

| | |
|---|---|
| Document | Phase 1 planning document |
| Version | 1.1 — Approved |
| Date | 26 Dec 2026 |
| Status | **Approved** on 26 Dec 2026 by your instruction to continue. All PROPOSED decisions were adopted as written and can still be changed on request. |
| Next phase | Phase 2 — Content Strategy & Bilingual Copywriting (in progress) |

### How to read this document

Each decision has a status:

- **LOCKED**: you already decided this. It will not change unless you ask.
- **AGREED EARLIER**: settled in the earlier planning conversation. Please reconfirm it.
- **PROPOSED**: my professional recommendation. **It needs your approval.**
- **NEEDS INPUT**: a fact only NOVIX can provide. Work can continue, but the answer is needed before the phase listed next to it.

Every decision appears in the decision log in section 14.

### Contents

1. Project brief
2. Scope for version 1
3. Roles and approval process
4. Information architecture
5. Navigation and scroll behavior specification
6. Bilingual and RTL/LTR specification
7. Section-by-section specification (12 sections)
8. CMS content model
9. Contact form specification
10. Non-functional requirements
11. Proposed technology direction
12. Content and assets NOVIX must supply
13. Risks and mitigations
14. Decision log
15. Phase 1 deliverables and approval checklist

---

## 1. Project brief

### 1.1 About NOVIX
NOVIX is a design and software development studio. The website is the studio's main digital presence. It must look and feel **luxurious and premium**, and show that NOVIX produces high-quality design and engineering. The website itself is the first piece of proof.

### 1.2 Business goals (PROPOSED order of priority)
1. **Generate qualified project leads**, mainly through the contact form in the Final CTA section.
2. **Build brand authority**: position NOVIX as a premium studio, not a low-cost freelancer.
3. **Show the work**: present selected projects and the range of skills.
4. **Build trust**: through the process, testimonials, stats and the FAQ.

### 1.3 Target audiences (PROPOSED, NEEDS INPUT to confirm)
| Audience | Language | What they need to see |
|---|---|---|
| Iranian businesses and startups (founders, managers, marketing leads) | Persian | Credibility, quality, a clear process, cost and timeline expectations, local contact options |
| International and diaspora clients (agencies, startups, Persian-speaking business owners abroad) | English | Professional standard, portfolio quality, communication across time zones, the range of technologies |
| Partners and potential hires (secondary) | Both | Studio identity and quality of work |

### 1.4 Primary conversion
- **Main action:** submitting the contact form in **#contact**.
- **Secondary actions:** clicking email, phone or messenger links, opening a project in Selected Works, and switching language.

### 1.5 Success measures (PROPOSED targets, reviewed after launch)
| Measure | Target |
|---|---|
| Share of visits that submit the contact form | ≥ 1.5% in the first 3 months |
| Share of visits that reach #works or further down the page | ≥ 50% |
| Performance: Lighthouse score on mobile | ≥ 90 |
| Accessibility: Lighthouse score, plus a manual WCAG 2.2 AA audit | ≥ 95, with no AA failures |
| Core Web Vitals (75th percentile of real visits) | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 |

---

## 2. Scope for version 1

### 2.1 In scope
- One homepage in **Persian** (`/fa`) and one in **English** (`/en`), each with the 12 agreed sections.
- Smooth-scroll navigation, scroll-spy (highlighting the menu item for the current section), a mobile menu, and a language switcher that keeps the visitor's current section.
- A project detail dialog that opens within the page in Selected Works.
- A working contact form: validation, spam protection, email notification, storage in the CMS, and an automatic reply.
- A CMS so the NOVIX team can edit all text and images in both languages without a developer.
- SEO for both languages, structured data, and social-sharing previews.
- Privacy-friendly analytics.
- A minimal 404 page and a privacy notice (see D-08).

### 2.2 Out of scope for version 1 (PROPOSED)
- Separate pages for case studies, the blog, careers or services. Each would break the single-page rule; they can be considered in Phase 12.
- A light/dark theme switch. One theme is chosen in Phase 3.
- A third language.
- User accounts, client portals, payments, online booking or live chat.
- Hiring a photographer or producing video. NOVIX supplies these assets, or they are budgeted separately.

---

## 3. Roles and approval process

| Role | Who | Responsibility |
|---|---|---|
| Product owner and approver | You | Approve each phase, decide on PROPOSED items |
| Content owner | NOVIX team (NEEDS INPUT: name a person) | Supply facts, assets, permissions; review copy |
| Native reviewers | One Persian and one English reviewer (NEEDS INPUT) | Proofread copy in Phases 2 and 10 |
| Planning, design and development | AI assistant (this project), with you | Prepare the deliverables for each phase |

**Approval process:** at the end of each phase I present a summary and an approval checklist. You reply with "approved", "approved with changes" (listing them), or "rejected". The next phase starts only after an approval.

---

## 4. Information architecture

### 4.1 Addresses (URLs) — AGREED EARLIER
| Address | Content | Direction |
|---|---|---|
| `/` | Redirects to `/fa` (see D-05 for the returning-visitor rule) | — |
| `/fa` | Persian homepage (**default language**) | Right-to-left |
| `/en` | English homepage | Left-to-right |
| Any other address | Minimal 404 page in the matching language, with a link back to the homepage | Matches the language |

There are no other pages. The privacy notice opens in a dialog on the homepage (D-08).

### 4.2 Page map and anchor IDs (PROPOSED: D-02, D-03)

Anchor IDs are **identical in both languages and written in English**. Persian characters in an address are converted into long unreadable codes when a link is shared, and identical IDs let the language switcher keep the visitor's position.

```
/fa  and  /en   (same structure, same order)
│
├── 1.  Header & Navigation   (fixed at the top; not a scroll target)
├── 2.  Hero                  #hero
├── 3.  About NOVIX           #about
├── 4.  Services Overview     #services
├── 5.  Technologies & Exp.   #expertise
├── 6.  Selected Works        #works
├── 7.  Our Process           #process
├── 8.  Why NOVIX             #why-novix
├── 9.  Testimonials          #testimonials
├── 10. FAQ                   #faq
├── 11. Final CTA             #contact
└── 12. Footer                (not a scroll target)
```

### 4.3 Menu items (PROPOSED: D-03)

Putting all ten sections in the header would look crowded and less premium. The header shows six links plus one call-to-action button. **The footer lists every section**, so nothing is unreachable.

| Order | English label | Persian label | Target |
|---|---|---|---|
| 1 | About | درباره ما | #about |
| 2 | Services | خدمات | #services |
| 3 | Expertise | تخصص‌ها | #expertise |
| 4 | Works | نمونه‌کارها | #works |
| 5 | Process | فرایند کار | #process |
| 6 | FAQ | پرسش‌های متداول | #faq |
| CTA button | Start a Project | شروع پروژه | #contact |
| Logo | (NOVIX logo) | (NOVIX logo) | #hero (back to top) |

**Footer quick links:** About, Services, Expertise, Works, Process, Why NOVIX, Testimonials, FAQ, Contact, plus "Back to top".

### 4.4 Heading structure (for SEO and screen readers)
- **One main heading (H1)** per page: the Hero headline.
- Each section title from #about to #contact is a **second-level heading (H2)**.
- Items inside a section (a service, a project, a step, an FAQ question) are **third-level headings (H3)**.
- The header and footer use landmark regions (navigation, footer) instead of headings.

---

## 5. Navigation and scroll behavior specification

### 5.1 Behavior rules
| # | Rule |
|---|---|
| N1 | Every menu, footer, logo and in-page button link scrolls smoothly to its section on the same page. **No navigation link loads a new page.** |
| N2 | After scrolling, the section title sits **just below the fixed header** and is never hidden behind it. |
| N3 | The address bar updates to show the section (for example `/fa#services`) **without reloading the page and without adding entries to the browser history**, so the Back button leaves the site instead of stepping through sections (PROPOSED: D-06). |
| N4 | Opening a shared link such as `/en#process` loads the page and lands on that section. |
| N5 | **Scroll-spy:** while the visitor scrolls, the menu item of the section currently on screen is highlighted. A section counts as "current" when it crosses a line about 40% from the top of the screen. No menu item is highlighted while the Hero is in view. Sections without a menu item (Why NOVIX, Testimonials) leave the highlight on the nearest preceding menu item (PROPOSED). |
| N6 | **Language switch keeps the position:** switching from `/fa#works` goes to `/en#works`, landing on the same section. |
| N7 | **Reduced motion:** if the visitor's device asks for reduced motion, links jump to the section instantly instead of scrolling smoothly. |
| N8 | **Keyboard focus** moves to the target section after a jump, so keyboard and screen-reader users continue reading from there. |
| N9 | A **"Skip to content"** link (Persian: «رفتن به محتوای اصلی») is the first focusable item on the page. |
| N10 | Smooth scrolling takes about **0.6–1.0 seconds** whatever the distance, with gentle easing. The exact values are set in Phase 5. |
| N11 | Scrolling by the visitor (mouse wheel, touch, keyboard) is **never taken over** or slowed down. Only scrolling started by a link is animated (PROPOSED: D-07). |

### 5.2 Header behavior (PROPOSED: D-20)
- Fixed at the top and **always visible**, so the "Start a Project" button can always be reached.
- **Over the Hero:** transparent background, larger size.
- **After leaving the Hero:** a solid or blurred background, a slightly smaller height and a subtle bottom border.
- **Mobile and tablet (below 1024 px wide):** the menu collapses into a menu button that opens a full-screen overlay showing the links, the CTA, the language switcher and the contact shortcuts. The overlay closes when a link is chosen, when Escape is pressed, or when the close button is used. While it is open, the page behind it cannot scroll and keyboard focus stays inside the overlay.

### 5.3 Navigation acceptance tests (used in Phases 7 and 10)
1. Every header and footer link reaches the correct section in both languages, on desktop and mobile.
2. The section title is fully visible below the header after every jump.
3. The address bar shows the correct `#id`, and Back does not step through sections.
4. Reloading a page with `#id` in the address lands on that section.
5. Switching language from any section keeps the same section.
6. The highlighted menu item always matches the section on screen.
7. With reduced motion turned on, every jump is instant.
8. The whole menu can be used with the keyboard alone, and focus is always visible.
9. The mobile overlay closes after a link is chosen, and the page scrolls to the section.
10. No navigation action triggers a full page load.

---

## 6. Bilingual and RTL/LTR specification

### 6.1 General rules
| # | Rule | Status |
|---|---|---|
| L1 | Persian is the default language. Persian pages are right-to-left; English pages are left-to-right. | LOCKED / AGREED EARLIER |
| L2 | Each page declares its language and direction so browsers, screen readers and search engines handle it correctly. | PROPOSED |
| L3 | **Content parity:** both languages have the same 12 sections and the same items. An item (project, testimonial, FAQ and so on) is published only when **both** language versions are complete. | PROPOSED (D-10) |
| L4 | Copy is **written natively** in each language (adapted to the reader, not translated word for word), within the same meaning and character limits. | PROPOSED |
| L5 | The language switcher appears in the header, in the mobile overlay and in the footer. Labels: "EN" on the Persian page and "فا" on the English page. | PROPOSED |
| L6 | The language a visitor chooses is remembered. A returning visitor who chose English and opens `/` goes to `/en`. Everyone else goes to `/fa`. | PROPOSED (D-05) |

### 6.2 What mirrors and what does not
| Mirrors in RTL | Never mirrors |
|---|---|
| Overall layout: logo on the starting side, menu order, text alignment | Logos (NOVIX, clients, technologies) |
| Direction arrows on "next/previous", links and sliders | Photos, videos and project screenshots |
| Slider and carousel direction, and the direction of timelines and progress indicators | Media controls (play, pause) |
| Order of the process steps | Phone numbers, emails and website addresses (always shown left-to-right) |
| Placement of form labels and icons inside form fields | Code snippets and technology names |
| Side of the accordion icon and the close button | Check marks and universal symbols |

### 6.3 Numbers, dates and mixed text
| # | Rule | Status |
|---|---|---|
| L7 | The Persian page shows **Persian digits** (۱۲۳) in text, stats, process step numbers and the copyright year. The English page uses Latin digits. | PROPOSED (D-09) |
| L8 | Phone numbers and emails are always displayed left-to-right as one unbroken unit, even inside Persian text. | PROPOSED |
| L9 | Form fields accept Persian, Arabic and Latin digits and convert them to Latin digits behind the scenes, so phone numbers are always readable. | PROPOSED |
| L10 | The copyright year in the Persian footer uses the **Solar Hijri** calendar (for example ۱۴۰۵); the English footer uses the Gregorian calendar. | PROPOSED (D-09) |
| L11 | English words inside Persian text (brand names, technologies such as "React") are isolated so punctuation and word order display correctly. | PROPOSED |
| L12 | Brand name: the logo always uses the Latin "NOVIX". In running Persian text, the transliteration **«نوویکس»** is used to avoid mixed-direction problems, except in technical lists. | PROPOSED (D-11) |

### 6.4 Typography constraints for Persian (handed to Phase 3)
- No all-caps, letter-spacing or italics on Persian text, because they break the joined Persian letters.
- Persian text needs more line height than English (about 1.8–2.0 compared with 1.5–1.6 for body text).
- The Persian and English typefaces must look **equally premium** and feel similar in weight.
- The Persian typeface must support the zero-width non-joiner (نیم‌فاصله), Persian digits and the Persian forms of ی and ک.
- Fonts are **hosted on our own server**, not loaded from Google Fonts or another third party. This keeps them fast and reachable from Iran, and avoids privacy issues.

---

## 7. Section-by-section specification

**Notes for every section**
- **Localized** means written separately in Persian and English. **Shared** means one value used for both languages (images, links, numbers).
- Character limits are **per language**. The design must fit the longer of the two versions.
- Item counts are minimum and maximum for launch. Editors can change them later within these limits.
- **Proposed example content is only a starting point.** NOVIX must confirm the real services, facts and wording in Phase 2.

### 7.1 Section 1 — Header and Navigation
- **Purpose:** orientation, quick access to sections, a "Start a Project" button that is always visible, and the language switch.
- **Content:** logo (shared); six menu items with a label (localized) and a target ID (shared); CTA label (localized); labels for the language switcher, the menu button and the close button (localized, including screen-reader labels).
- **Behavior:** see sections 5.1 and 5.2.
- **Acceptance:** the navigation acceptance tests in 5.3 pass.

### 7.2 Section 2 — Hero (`#hero`)
- **Purpose:** within about 5 seconds, show who NOVIX is and what it does, create a premium first impression, and lead the visitor to Contact or Works.
- **Content**
  | Field | Type | Limit |
  |---|---|---|
  | Eyebrow (short label above the headline) | Localized | ≤ 40 characters |
  | Headline (the page's main H1) | Localized | ≤ 60 characters |
  | Subheadline | Localized | ≤ 160 characters |
  | Primary button "Start a Project" → #contact | Localized label | ≤ 20 characters |
  | Secondary button "View Our Work" → #works | Localized label | ≤ 20 characters |
  | Background visual: image, short silent video loop, or 3D scene (chosen in Phase 5) | Shared | Video ≤ 4 MB, with a still image shown while it loads |
  | Scroll cue → #about | Localized screen-reader label | — |
- **Rules:** the headline is real text, never part of an image, so it can be translated and indexed. The headline and both buttons are visible without scrolling at 1366×768 on desktop and 375×667 on mobile.

### 7.3 Section 3 — About NOVIX (`#about`)
- **Purpose:** introduce the studio, its philosophy and evidence of experience.
- **Content**
  | Field | Type | Limit |
  |---|---|---|
  | Section title (H2) | Localized | ≤ 40 |
  | Intro paragraph | Localized | ≤ 400 |
  | Mission or philosophy statement | Localized | ≤ 160 |
  | Stats (3–4 items): value | Shared | Number |
  | Stats: suffix ("+", "%") and label | Localized | Label ≤ 30 |
  | Supporting image (studio, team or abstract brand visual) | Shared, with localized alt text | — |
- **Rules:** every stat must be **true and verifiable** (NEEDS INPUT). Stats can count up when they appear (Phase 9), with no animation in reduced-motion mode.

### 7.4 Section 4 — Services Overview (`#services`)
- **Purpose:** state clearly what NOVIX offers.
- **Content:** section title (≤ 40) and intro (≤ 200), localized. **4–6 services**, each with:
  - icon (shared)
  - title (≤ 30, localized)
  - description (≤ 180, localized)
  - capability tags: 3–6 tags of ≤ 20 characters each, localized
  - an optional "Discuss this service" link that scrolls to #contact and **pre-selects that service in the form** (PROPOSED: D-13)
- **Proposed service list (NEEDS INPUT to confirm):**
  1. Brand Identity & Strategy — هویت بصری و استراتژی برند
  2. UI/UX & Product Design — طراحی رابط و تجربه کاربری
  3. Website Design & Development — طراحی و توسعه وب‌سایت
  4. Mobile App Development — توسعه اپلیکیشن موبایل
  5. Custom Software & Web Applications — نرم‌افزار و وب‌اپلیکیشن اختصاصی
  6. (Optional) Support & Growth — پشتیبانی و رشد

### 7.5 Section 5 — Technologies & Expertise (`#expertise`)
- **Purpose:** show technical depth and the range of tools.
- **Content:** title (≤ 40) and intro (≤ 200), localized.
  - **Technology groups** (3–6), each with a localized name. Proposed groups: Design, Frontend, Backend, Mobile, Cloud & DevOps.
  - **Technologies** inside each group: name and single-color logo (shared).
  - **Expertise highlights** (2–4, optional): title (≤ 30) and text (≤ 160), localized.
- **Rules:** **no skill-percentage bars or charts** (PROPOSED: D-21). They look generic and cannot be verified. Technology logos are never mirrored and are shown in one consistent style. NOVIX supplies the real technology list (NEEDS INPUT).

### 7.6 Section 6 — Selected Works (`#works`)
- **Purpose:** prove quality with real projects. This is the most important trust section.
- **Content**
  - Title (≤ 40) and intro (≤ 200), localized.
  - **4–8 featured projects** (6 recommended). Each **card** shows a cover image (shared), title (≤ 40, localized), client name (localized, or "Confidential client" when under NDA), category (localized) and year (shared).
  - **Project detail dialog** (PROPOSED: D-04). It opens within the page when a card is clicked, so the site stays single-page. It contains:
    - a gallery of 3–8 images (shared, with localized alt text)
    - challenge, solution and result, each ≤ 400 characters, localized
    - the services used (links to Service items) and the technologies used (links to Technology items)
    - an optional link to the live project (opens in a new tab and is marked as external)
    - previous/next buttons to move between projects without closing the dialog
  - The dialog closes with the close button, Escape, or a click outside it. Focus returns to the card that opened it.
- **Rules:** written permission from the client for each project (NEEDS INPUT). There are no category filters in version 1 because there are at most 8 projects (PROPOSED: D-22). Opening a project does **not** change the address in version 1 (PROPOSED: D-04).

### 7.7 Section 7 — Our Process (`#process`)
- **Purpose:** lower the perceived risk by showing a clear, professional way of working.
- **Content:** title (≤ 40) and intro (≤ 200), localized. **4–6 steps**, each with a number (shared, shown in Persian digits on `/fa`), a title (≤ 25, localized), a description (≤ 200, localized) and optional typical deliverables (localized tags).
- **Proposed steps (NEEDS INPUT to confirm):**
  1. Discover — کشف و شناخت
  2. Strategy — استراتژی
  3. Design — طراحی
  4. Develop — توسعه
  5. Launch & Support — راه‌اندازی و پشتیبانی
- **Rules:** the steps run in the reading direction: right to left in Persian, left to right in English.

### 7.8 Section 8 — Why NOVIX (`#why-novix`)
- **Purpose:** state clearly why a client should choose NOVIX over the alternatives.
- **Content:** title (≤ 40, localized). **3–6 differentiators**, each with an icon (shared), a title (≤ 30) and a description (≤ 160), localized.
- **Proposed themes (NEEDS INPUT to confirm):**
  1. Design and engineering under one roof
  2. A bilingual team serving both local and international clients
  3. Premium quality, measured by performance and accessibility standards
  4. A transparent process and clear communication
  5. Long-term partnership and support after launch

### 7.9 Section 9 — Testimonials (`#testimonials`)
- **Purpose:** social proof from real clients.
- **Content:** title (≤ 40, localized). **3–8 testimonials**, each with:
  - the quote (≤ 300, localized)
  - the client's name, role and company (localized)
  - a photo or company logo (shared, optional)
  - an optional link to the related project, which opens its detail dialog
- **Rules**
  - Written permission from every quoted client is required (NEEDS INPUT).
  - A quote given in one language is translated faithfully for the other; the client approves the translation where possible.
  - If shown as a slider, it **does not move on its own** (PROPOSED: D-23); the visitor controls it, and it moves in the reading direction.
- **Launch rule:** at least 3 real testimonials. If NOVIX cannot supply 3, you will need to decide what this section becomes (see Risk R1).

### 7.10 Section 10 — FAQ (`#faq`)
- **Purpose:** answer the questions that stop people from getting in touch, and support SEO.
- **Content:** title (≤ 40, localized). **6–10 questions**, each with a question (≤ 120) and an answer (≤ 600), localized. Answers may link only to sections of the homepage or to email.
- **Behavior:** an accordion. All items are closed at first, several can be open at once, and it is fully usable with the keyboard.
- **SEO:** the questions and answers also feed the FAQ structured data, which can display them directly in search results.
- **Proposed topics:** typical cost, timeline, how projects start, ownership of the design and code, support after launch, working with clients abroad (time zones, payment), technologies used, revisions, confidentiality (NDA).

### 7.11 Section 11 — Final CTA (`#contact`)
- **Purpose:** turn interest into a conversation.
- **Content** (PROPOSED: D-12)
  - Headline (≤ 60) and supporting text (≤ 200), localized.
  - The **contact form** (section 9).
  - **Direct contact options** (shared): email, phone, WhatsApp, Telegram. Which messengers to show is NEEDS INPUT (D-14).
  - A response-time promise (localized), for example "We reply within one business day" (NEEDS INPUT).
  - A link for booking a call is **deferred** to Phase 12.

### 7.12 Section 12 — Footer
- **Content**
  - logo, plus a tagline of ≤ 80 characters (localized)
  - quick links to every section (section 4.3)
  - contact details and city or address (localized, NEEDS INPUT)
  - social links (shared, NEEDS INPUT)
  - a **privacy notice** link that opens a dialog (D-08)
  - the language switcher
  - "Back to top" → #hero
  - copyright line: "© 2026 NOVIX. All rights reserved." / «© ۱۴۰۵ نوویکس. تمامی حقوق محفوظ است.» (NEEDS INPUT: legal entity name)

---

## 8. CMS content model

**General rules**
- Every collection item has a **sort order** and a **published/hidden** setting.
- A Persian and an English version are required before an item can be published (rule L3).
- Every image needs alt text in both languages.
- Editing the CMS needs no developer help.

### 8.1 Single entries (one of each)
| Entry | Main fields (L = localized, S = shared) |
|---|---|
| Site Settings | site name (L), SEO title and description (L), social-sharing image (S, one per language if it contains text), contact email and phone (S), messenger links (S), social links (S), address (L), legal entity name (L), response-time promise (L), analytics ID (S) |
| Navigation | menu items: label (L), target ID (S, chosen from the fixed list of section IDs); CTA label (L) |
| Hero | eyebrow, headline, subheadline, button labels (L); background media and still image (S) |
| About | title, intro, mission (L); stats list: value (S), suffix and label (L); image (S) with alt text (L) |
| Section Intros | title and intro (L) for Services, Expertise, Works, Process, Why NOVIX, Testimonials and FAQ |
| Final CTA | headline, supporting text (L); form labels and messages (L); budget ranges (L) |
| Footer | tagline, copyright text (L) |
| Privacy Notice | title and body text (L), last-updated date (S) |

### 8.2 Collections (many items)
| Collection | Fields | Used in |
|---|---|---|
| Service | icon (S); title, description, tags (L) | Services, Works, the form's "service" list |
| Technology Group | name (L) | Expertise |
| Technology | name (S), logo (S), group (link) | Expertise, Works |
| Expertise Highlight | title, text (L) | Expertise |
| Project | slug (S); title, client, category, challenge, solution, result (L); cover and gallery (S) with alt text (L); year, live URL (S); services and technologies (links); featured (S) | Works, Testimonials |
| Process Step | number (S); title, description, deliverables (L) | Process |
| Differentiator | icon (S); title, description (L) | Why NOVIX |
| Testimonial | quote, name, role, company (L); photo or logo (S); related project (link) | Testimonials |
| FAQ Item | question, answer (L) | FAQ |
| Form Submission | name, email, phone, company, service, budget, message, language, date, status (new / contacted / closed) | Inbox for NOVIX only; never shown on the site |

**Fixed in the system, not editable in the CMS:** the list and order of the 12 sections, and their anchor IDs. This protects the agreed structure.

---

## 9. Contact form specification

### 9.1 Fields (PROPOSED: D-15)
| Field | Required | Rules |
|---|---|---|
| Full name | Yes | 2–80 characters |
| Email | Yes | Must be a valid email |
| Phone | No | Accepts Persian, Arabic or Latin digits. The English form suggests including a country code. |
| Company | No | ≤ 80 characters |
| Service of interest | No | Chosen from the Service list, plus "Not sure yet". Pre-filled when the visitor arrives from a service card. |
| Budget range | No | **Ranges differ by language**: Toman on `/fa`, US dollars on `/en`, plus "Not sure yet". The ranges themselves are NEEDS INPUT (D-16). |
| Message | Yes | 20–2,000 characters |
| Privacy consent | Yes | Checkbox linking to the privacy notice dialog |
| Hidden | — | Page language and submission time, recorded automatically; plus an invisible spam trap |

### 9.2 States and messages
- **Validation:** each field is checked when the visitor leaves it and again on submit. Error messages are clear, sit next to their field and are in the page's language. On submit, focus moves to the first error.
- **Submitting:** the button is disabled and shows progress, so the form cannot be sent twice.
- **Success:** a thank-you message replaces the form and repeats the response-time promise.
- **Failure:** everything the visitor typed is kept. The message suggests trying again or writing to the email address directly.

### 9.3 Delivery and protection (PROPOSED: D-17, D-18)
- Each submission is **emailed to the NOVIX inbox** and **saved in the CMS** as a Form Submission, as a backup and simple lead list.
- The visitor receives an **automatic confirmation email in their language** (D-17).
- **Spam protection without Google reCAPTCHA**, which can be unreliable from Iran and raises privacy concerns: an invisible trap field, a minimum time to fill in the form, a limit on submissions per visitor, and checking every field again on the server.
- **Data retention:** submissions are kept for 12 months, then deleted (D-19).

---

## 10. Non-functional requirements

### 10.1 Performance budget
| Item | Budget |
|---|---|
| Largest Contentful Paint (time to show the main content) | ≤ 2.5 s on a mid-range phone over 4G |
| Interaction to Next Paint (responsiveness) | ≤ 200 ms |
| Cumulative Layout Shift (visual stability) | ≤ 0.1 |
| Lighthouse performance score (mobile) | ≥ 90 |
| Data loaded before the first view (excluding lazy-loaded media) | ≤ 1.5 MB |
| Fonts per language | ≤ 150 KB in total |
| Images below the first screen | Loaded only when the visitor approaches them, in modern formats |

### 10.2 Accessibility
- **WCAG 2.2 level AA** in both languages.
- Full keyboard use, with a focus indicator that is always visible.
- Tested with NVDA (Windows) and VoiceOver (iOS and macOS).
- Text contrast at least 4.5:1 (3:1 for large text and interface elements).
- Touch targets at least 44 × 44 px (this goes beyond the AA minimum).
- Every animation has a reduced-motion alternative. No content flashes or moves automatically for more than 5 seconds without a way to pause it.

### 10.3 Browser and device support (PROPOSED)
- The latest two versions of Chrome, Edge, Firefox, Safari (macOS and iOS) and Samsung Internet.
- iOS 16 or later, and Android 10 or later.
- **Screen sizes:**
  | Range | Name | Design reference width |
  |---|---|---|
  | 360–767 px | Mobile | 390 |
  | 768–1023 px | Tablet | 768 |
  | 1024–1439 px | Desktop | 1440 |
  | 1440 px and wider | Large desktop | 1440, with the content width capped |

### 10.4 SEO
- A title, description and social-sharing image for each language.
- Language alternates linking `/fa` and `/en`, with `/fa` as the default for unmatched languages.
- Each page declares its own address as the canonical one.
- Structured data for the organization (Organization / ProfessionalService), its services and the FAQ.
- A sitemap file listing both language pages, and a robots file.
- A clean heading structure (section 4.4).
- All text is real, indexable text: none of it is inside images, and all of it is present when the page loads.

### 10.5 Security
- HTTPS everywhere, with standard security headers.
- Every form field is checked on the server as well as in the browser.
- No secrets in the code repository.
- The CMS admin area is protected by strong passwords and two-factor authentication where available, plus a limit on login attempts.
- A regular schedule for dependency updates.

### 10.6 Privacy and analytics (PROPOSED: D-24)
- **Cookie-free, privacy-friendly analytics** that we host ourselves, for example Umami or Matomo. Google Analytics may be blocked or unreliable from Iran.
- Because no tracking cookies are used, **no cookie banner is needed**. A privacy notice explains what is collected.
- **Events to track:** menu clicks, CTA clicks, language switches, project dialog opens, FAQ opens, form started, form submitted and form errors, clicks on contact links, and how far down the page visitors scroll.

### 10.7 Maintainability
- Editors can change all text, images and lists through the CMS.
- Adding a project, testimonial or FAQ requires no developer.
- The editor guide is delivered in Phase 11.

---

## 11. Proposed technology direction (final confirmation in Phase 6)

| Area | Proposal | Status |
|---|---|---|
| Framework | Next.js with TypeScript | AGREED EARLIER |
| CMS | **Payload CMS**: open source and hosted on our own server. It runs inside the same Next.js project and has built-in per-field translation (Persian and English), and it does not depend on a foreign SaaS provider that might restrict access from Iran. Alternatives: Strapi (also self-hosted) and Sanity (hosted SaaS, with a sanctions and access risk). | PROPOSED (D-25) |
| Database | PostgreSQL (final choice in Phase 6) | PROPOSED |
| Hosting | Depends on where most visitors are. **Mostly Iran:** an Iranian cloud provider that supports Node.js (for example ArvanCloud, Liara or Hamravesh), for speed and reliable access. **Mostly international:** an international platform or server, with a CDN. **Both:** compare a hybrid setup in Phase 6. | NEEDS INPUT (D-26) |
| Email delivery | A transactional email service or SMTP server reachable from the chosen host | Phase 6 |
| Analytics | Self-hosted Umami or Matomo | PROPOSED (D-24) |

> **Important note about XAMPP.** The project folder sits inside XAMPP (Apache, PHP, MySQL). The agreed Next.js stack **does not run on XAMPP**. It needs Node.js locally and a hosting provider that supports Node.js in production. XAMPP will not be used for this project unless you decide to change the stack (D-27).

---

## 12. Content and assets NOVIX must supply

The asset inventory starts in Phase 2. Items marked ★ block design or launch if missing.

| # | Item | Needed by |
|---|---|---|
| A1 ★ | Existing logo files (vector format) and any brand material. **Received:** the gold wordmark as a 1024×341 PNG. Still needed: a vector (SVG/AI/PDF) or high-resolution transparent version. | Phase 3 |
| A2 ★ | Confirmed list of services | Phase 2 |
| A3 ★ | Company facts for the stats: founding year, number of projects, number of clients and so on | Phase 2 |
| A4 ★ | 4–8 projects: images, descriptions and client permission | Phase 2 |
| A5 ★ | At least 3 testimonials with written permission | Phase 2 |
| A6 | Technology list grouped by area | Phase 2 |
| A7 ★ | Contact details: email, phone, messengers, city or address | Phase 2 |
| A8 | Social media accounts | Phase 2 |
| A9 ★ | Budget ranges in Toman and US dollars | Phase 2 |
| A10 | Response-time promise | Phase 2 |
| A11 ★ | Legal entity name (for the copyright line and privacy notice) | Phase 2 |
| A12 | Team or studio photos (optional) | Phase 3 |
| A13 ★ | Domain name: registered, or to be registered | Phase 6 |
| A14 | Names of the content owner and native reviewers | Phase 2 |
| A15 ★ | Main audience split (Iran / international) | Phase 6 |

---

## 13. Risks and mitigations

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | Too few real projects or testimonials (fewer than 4 projects or fewer than 3 testimonials) | High: weak trust sections | Collect them early (Phase 2). Present concept or internal projects honestly labeled as such. If there are still not enough testimonials, you decide whether to replace the section with client logos (it stays as section 9 under the same anchor). |
| R2 | Sanctions or filtering block third-party services (fonts, analytics, reCAPTCHA, SaaS CMS, payment for tools) | High | Self-hosted fonts, analytics and CMS; no Google reCAPTCHA; hosting chosen according to the audience |
| R3 | Licenses for premium Persian fonts cost money | Medium | Include the cost in Phase 3; a high-quality free fallback exists (for example Vazirmatn) |
| R4 | Heavy motion or 3D slows the site | High: worse conversion and SEO | Performance budget in section 10.1; check after every effect in Phase 9; still-image fallback |
| R5 | A single page limits SEO reach | Medium | Strong metadata, structured data, FAQ data; separate pages can be considered in Phase 12 |
| R6 | Persian and English copy drift apart in quality or meaning | Medium | Native writing, a glossary, two native reviewers, the parity rule L3 |
| R7 | Content and assets arrive late | High: schedule slips | Asset inventory with due dates; placeholders only with explicit agreement |
| R8 | Messengers (WhatsApp, Telegram) are filtered in Iran | Low–Medium | Always show email and phone too; optionally add a local messenger (D-14) |
| R9 | Scope creep (blog, case pages, extra features) | Medium | The out-of-scope list in 2.2; new requests go to the Phase 12 backlog |
| R10 | Hosting does not suit the stack (XAMPP or PHP-only shared hosting) | High | Hosting decision in Phase 6 (D-26, D-27) |

---

## 14. Decision log

### 14.1 Locked or agreed earlier (please reconfirm the AGREED EARLIER items)
| ID | Decision | Status |
|---|---|---|
| D-L1 | Single-page website with the 12 sections in the agreed order | LOCKED |
| D-L2 | Persian (RTL) and English (LTR) | LOCKED |
| D-L3 | All navigation links are smooth-scroll anchors within the homepage | LOCKED |
| D-L4 | Work phase by phase, with your approval at each stage | LOCKED |
| D-01 | Persian is the default; addresses are `/fa` and `/en`; `/` redirects to `/fa` | AGREED EARLIER |
| D-L5 | Next.js with TypeScript, plus a headless CMS; the team edits content itself | AGREED EARLIER |
| D-L6 | The brand already exists in part and will be refined, not created from scratch | AGREED EARLIER |
| D-L7 | The official logo is the gold metallic "NOVIX" wordmark on black (`docs/brand/novix-logo-gold.png`) | LOCKED |
| D-L8 | Visual direction: **luxurious, premium, black and gold**, matching the logo. The site uses one dark theme. | LOCKED |

### 14.2 Proposed — need your approval
| ID | Decision | Reference |
|---|---|---|
| D-02 | Anchor IDs are in English and identical in both languages: `#hero #about #services #expertise #works #process #why-novix #testimonials #faq #contact` | 4.2 |
| D-03 | Header menu shows six links (About, Services, Expertise, Works, Process, FAQ) plus a "Start a Project" button; the footer links to every section | 4.3 |
| D-04 | Selected Works opens projects in a dialog within the page; opening a project does not change the address in version 1 | 7.6 |
| D-05 | The chosen language is remembered; `/` sends returning English visitors to `/en` and everyone else to `/fa` | 6.1 |
| D-06 | The address bar shows the current section without adding Back-button history entries | 5.1 |
| D-07 | The visitor's own scrolling is never taken over; only link-triggered scrolling is animated | 5.1 |
| D-08 | The privacy notice opens in a dialog (no separate page). The only other page is a minimal 404 for invalid addresses. | 2.1, 4.1 |
| D-09 | Persian digits and the Solar Hijri copyright year on the Persian page | 6.3 |
| D-10 | Content parity: an item is published only when both languages are complete | 6.1 |
| D-11 | Latin "NOVIX" in the logo; «نوویکس» in running Persian text | 6.3 |
| D-12 | Final CTA = form + direct contacts + response-time promise; booking link deferred | 7.11 |
| D-13 | Service cards can pre-select their service in the contact form | 7.4 |
| D-15 | Form fields and required fields as listed | 9.1 |
| D-17 | Automatic confirmation email to the visitor in their language | 9.3 |
| D-18 | Spam protection without Google reCAPTCHA | 9.3 |
| D-19 | Form submissions kept for 12 months | 9.3 |
| D-20 | Header always visible; transparent over the Hero, solid afterwards; full-screen menu on mobile | 5.2 |
| D-21 | No skill-percentage bars in Expertise | 7.5 |
| D-22 | No category filters in Selected Works in version 1 | 7.6 |
| D-23 | The testimonials slider never moves on its own | 7.9 |
| D-24 | Self-hosted, cookie-free analytics, so no cookie banner | 10.6 |
| D-25 | Payload CMS as the recommended CMS (confirmed in Phase 6) | 11 |
| D-28 | Phase order: content (Phase 2) comes before brand and design; Phases 2 and 3 may overlap if you approve | Roadmap |
| D-29 | The out-of-scope list for version 1 | 2.2 |
| D-30 | The proposed lists of services, process steps and Why NOVIX themes (to be confirmed with real content in Phase 2) | 7.4, 7.7, 7.8 |
| D-31 | The performance, accessibility and browser-support targets | 10 |

### 14.3 Needs input from NOVIX (not blocking Phase 1 approval)
| ID | Question | Needed by |
|---|---|---|
| D-14 | Which messengers to show: WhatsApp, Telegram, and/or a local messenger such as Bale | Phase 2 |
| D-16 | Budget ranges in Toman and US dollars | Phase 2 |
| D-26 | Main audience split (Iran / international), which decides the hosting | Phase 6 |
| D-27 | Confirm that XAMPP/PHP is not required, so that Node.js hosting is acceptable | Phase 6 |
| — | Items A1–A15 in section 12 | See table |

---

## 15. Phase 1 deliverables and approval checklist

### 15.1 Deliverables in this phase
- [x] Project roadmap: `docs/00-novix-roadmap.md`
- [x] Project brief, goals, audiences and success measures (section 1)
- [x] Scope for version 1 (section 2)
- [x] Roles and approval process (section 3)
- [x] Information architecture: addresses, page map, anchor IDs, menu, headings (section 4)
- [x] Navigation behavior specification and acceptance tests (section 5)
- [x] Bilingual and RTL/LTR specification (section 6)
- [x] Specification of all 12 sections (section 7)
- [x] CMS content model (section 8)
- [x] Contact form specification (section 9)
- [x] Non-functional requirements (section 10)
- [x] Proposed technology direction (section 11)
- [x] Inventory of content and assets NOVIX must supply (section 12)
- [x] Risk register (section 13)
- [x] Decision log (section 14)

### 15.2 To approve Phase 1, please confirm
1. **The roadmap**: the 12 phases, their order, and the approval gates.
2. **The AGREED EARLIER items** in 14.1 still stand.
3. **Each PROPOSED decision** in 14.2: approve, change or reject. You can approve them all at once and list only the exceptions.
4. **The audiences and goals** in section 1.
5. **The out-of-scope list** in section 2.2.
6. The **NEEDS INPUT** items in 14.3 and section 12 are acknowledged, with an owner and a rough date for each. They do not have to be answered now.

When Phase 1 is approved, Phase 2 (Content Strategy & Bilingual Copywriting) starts with the tone of voice and the copy deck structure. **Phase 2 has not started.**
