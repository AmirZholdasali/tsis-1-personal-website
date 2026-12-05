# TSIS #01 – Task #01: Requirements Baseline and Agile Plan

**Project:** Personal website for Amir Zholdassali
**Stack:** React + Vite + Tailwind CSS + i18next (KK / RU / EN)
**Hosting:** InfinityFree (static files only, uploaded to `htdocs`)

---

## 1. Context

### 1.1 Target audience
| Audience                                            | What they need                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| **Teachers and assessors**                          | Check that the TSIS tasks are done and see the quality of the work |
| **Recruiters and internship coordinators**          | Quickly read Amir's skills, projects and contact details           |
| **Classmates and peers**                            | See projects, find GitHub or socials, look for collaboration       |
| **Kazakh-, Russian- and English-speaking visitors** | Read the content in their preferred language                       |

### 1.2 User goals
- Understand who Amir is (study, interests, skills) within about 10 seconds.
- Browse projects, each with a short description, tech stack and links.
- Switch the language at any time without reloading the page.
- Contact Amir easily through email or social links.
- Use the site comfortably on a phone, a tablet or a desktop.

### 1.3 Scope (in)
- A single-page site with anchor-linked sections: **Header/Nav, Hero, About, Projects, Contact, Footer**.
- A language switcher for KK / RU / EN. The choice is saved in `localStorage`.
- Responsive layout (mobile-first) built with Tailwind.
- Subtle animations that respect `prefers-reduced-motion`.
- Unit and component tests (Vitest + React Testing Library).
- A static production build deployed to InfinityFree.

### 1.4 Constraints
- **Hosting:** InfinityFree serves static files only. It has no Node.js runtime, no SSR, and only limited PHP. The site must be a pure client-side build.
- **Deployment:** files are uploaded manually through FTP or the File Manager into `htdocs`. There is no built-in CI/CD.
- **Time:** an academic deadline, split into 2 short iterations.
- **Budget:** $0. Free tools, free hosting and free SSL only.
- **Content:** all text must exist in 3 languages, and the translations must stay in sync.

### 1.5 Risks
| ID   | Risk                                        | Likelihood | Impact | Mitigation                                                                              |
| ---- | ------------------------------------------- | ---------- | ------ | --------------------------------------------------------------------------------------- |
| R-01 | Missing or inconsistent translation keys    | Medium     | Medium | Single JSON per locale, EN fallback, a test that compares key sets                      |
| R-02 | InfinityFree downtime or slow response      | Medium     | Medium | Keep the bundle small and the assets optimized. Keep the GitHub repo as a backup source |
| R-03 | Wrong asset paths after deploy (blank page) | Medium     | High   | Set Vite `base: './'` and smoke-test `dist/` locally with `vite preview`                |
| R-04 | Large images hurt performance               | Medium     | Medium | Use WebP, explicit sizes and `loading="lazy"`                                           |
| R-05 | Animations cause accessibility problems     | Low        | Medium | Respect `prefers-reduced-motion` and keep motion decorative only                        |
| R-06 | Exposing personal data (phone, address)     | Low        | High   | Publish only a public email and public profiles                                         |
| R-07 | Scope creep (blog, CMS, backend)            | Medium     | Medium | Explicit exclusions list and backlog discipline                                         |

### 1.6 Exclusions (out of scope)
- Backend, database, user accounts or authentication.
- A server-side contact form that stores messages. Contact goes through `mailto:` and social links only.
- A blog, CMS or admin panel.
- Analytics and tracking cookies.
- Payments or e-commerce.
- Languages other than KK, RU and EN.

---

## 2. Functional Requirements

| ID        | Requirement                                                                                                                                                 | Priority |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **FR-01** | The site shows a sticky **Header** with the name or logo, navigation links (About, Projects, Contact) and a language switcher.                              | Must     |
| **FR-02** | Clicking a nav link smoothly scrolls to the matching section and moves focus to it.                                                                         | Must     |
| **FR-03** | The **Hero** section shows Amir's name, a one-line title (e.g. "Student / Developer"), a short tagline and a CTA button that leads to Projects or Contact.  | Must     |
| **FR-04** | The **About** section shows a short biography, education and a grouped skills list.                                                                         | Must     |
| **FR-05** | The **Projects** section shows project cards rendered from a data file. Each card has a title, description, tech tags and links (GitHub / demo).            | Must     |
| **FR-06** | The **Contact** section shows a `mailto:` email link and links to public profiles (GitHub, LinkedIn, Telegram). External links open in a new tab.           | Must     |
| **FR-07** | The user can switch between **Kazakh, Russian and English**. All UI text updates instantly without a page reload.                                           | Must     |
| **FR-08** | The selected language is saved in `localStorage` and restored on the next visit. On a first visit, the browser language is detected, with a fallback to EN. | Must     |
| **FR-09** | The `<html lang>` attribute and the document `<title>` / meta description update when the language changes.                                                 | Should   |
| **FR-10** | On screens narrower than 768px, navigation collapses into an accessible hamburger menu.                                                                     | Must     |
| **FR-11** | Sections fade or slide in when they scroll into view.                                                                                                       | Could    |
| **FR-12** | The footer shows the copyright year (computed automatically) and a "Back to top" link.                                                                      | Could    |

## 3. Non-Functional Requirements

| ID         | Category        | Requirement                                                                                                                                                                                            | How it is checked                                                     |
| ---------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| **NFR-01** | Responsiveness  | The layout works with no horizontal scroll from 320px to 1920px wide, using mobile-first Tailwind breakpoints.                                                                                         | Manual check at 320 / 768 / 1280 / 1920 px, plus DevTools device mode |
| **NFR-02** | Usability       | Any section is reachable within 1 click from the nav. The language switcher is visible on every viewport. Labels are clear in all 3 languages.                                                         | Hallway test with 3 users and a task-completion checklist             |
| **NFR-03** | Accessibility   | Targets **WCAG 2.1 AA**: semantic landmarks, alt text, colour contrast ≥ 4.5:1, full keyboard navigation, visible focus, a skip-link, reduced-motion support.                                          | Lighthouse Accessibility ≥ 95, axe DevTools with 0 critical issues    |
| **NFR-04** | Performance     | Lighthouse Performance ≥ 90 on mobile. Initial JS ≤ 150 KB gzipped. LCP < 2.5 s. Images are optimized (WebP, lazy-loaded).                                                                             | Lighthouse report and `vite build` size output                        |
| **NFR-05** | Privacy         | No cookies, trackers or third-party analytics. Only a public email and public profiles are shown. `localStorage` stores only the language code.                                                        | Code review and the DevTools Application tab                          |
| **NFR-06** | Security        | HTTPS through InfinityFree's free SSL. External links use `rel="noopener noreferrer"`. No `dangerouslySetInnerHTML` with translated strings. Dependencies have no high or critical `npm audit` issues. | `npm audit`, code review, browser padlock                             |
| **NFR-07** | Maintainability | Component-based structure, content kept in JSON (projects and translations) separate from UI, ESLint + Prettier, README with build and deploy steps.                                                   | Linter passes with 0 errors, and peer review                          |
| **NFR-08** | Compatibility   | Works on the latest 2 versions of Chrome, Firefox, Edge and Safari (desktop and mobile).                                                                                                               | Manual cross-browser check                                            |
| **NFR-09** | Testability     | Core components and i18n switching are covered by automated tests (≥ 70% line coverage on `src/components`).                                                                                           | `vitest --coverage`                                                   |

---

## 4. User Stories and Acceptance Criteria

**US-01 – Quick introduction**
As a **recruiter**, I want to see who Amir is right when the page opens, so that I can decide quickly whether the profile is relevant.
- **AC-01:** *Given* I open the site on any device, *When* the page loads, *Then* the Hero shows Amir's full name, title and tagline above the fold.
- **AC-02:** *Given* I am on the Hero, *When* I click the CTA button, *Then* the page scrolls smoothly to the Projects section.

**US-02 – Language switching**
As a **Kazakh-speaking visitor**, I want to switch the site to Kazakh, so that I can read the content in my native language.
- **AC-03:** *Given* the site is in English, *When* I select "ҚАЗ" in the language switcher, *Then* all visible text changes to Kazakh without a page reload.
- **AC-04:** *Given* I switched to Kazakh, *When* the language changes, *Then* `<html lang="kk">` is set.

**US-03 – Remembered language**
As a **returning visitor**, I want the site to remember my language, so that I don't have to choose it again.
- **AC-05:** *Given* I previously chose Russian, *When* I reopen the site in the same browser, *Then* the site loads in Russian.
- **AC-06:** *Given* this is my first visit and my browser language is unsupported (e.g. `de`), *When* the page loads, *Then* the site is shown in English.

**US-04 – Browse projects**
As a **teacher**, I want to see Amir's projects with their technologies and links, so that I can assess his practical skills.
- **AC-07:** *Given* I'm in the Projects section, *When* it renders, *Then* every project in the data file appears as a card with a title, description, tech tags and at least one link.
- **AC-08:** *Given* I click a project's GitHub link, *When* the link opens, *Then* it opens in a new tab with `rel="noopener noreferrer"`.

**US-05 – Contact**
As a **peer**, I want to find Amir's contact details easily, so that I can reach out about collaboration.
- **AC-09:** *Given* I'm in the Contact section, *When* I click the email link, *Then* my mail client opens with Amir's address pre-filled.
- **AC-10:** *Given* I'm in the Contact section, *When* I view it, *Then* links to GitHub and at least one other public profile are shown with accessible names.

**US-06 – Mobile navigation**
As a **mobile user**, I want a compact menu, so that navigation doesn't cover the content.
- **AC-11:** *Given* the viewport is narrower than 768px, *When* the page loads, *Then* nav links are hidden behind a hamburger button with `aria-expanded="false"`.
- **AC-12:** *Given* the menu is open, *When* I tap a link or press `Esc`, *Then* the menu closes and `aria-expanded` becomes `"false"`.

**US-07 – Keyboard and screen-reader access**
As a **keyboard-only user**, I want to navigate the whole site without a mouse, so that I can access all content.
- **AC-13:** *Given* I press `Tab` on page load, *When* focus lands on the first element, *Then* a visible "Skip to content" link appears.
- **AC-14:** *Given* I tab through the page, *When* any interactive element receives focus, *Then* a clearly visible focus ring is shown and the order follows the visual layout.

**US-08 – Reduced motion**
As a **user sensitive to motion**, I want animations to be turned off, so that the site doesn't make me uncomfortable.
- **AC-15:** *Given* my OS has "reduce motion" enabled, *When* I scroll through sections, *Then* the content appears without slide or fade animations.

---

## 5. Prioritized Backlog (MoSCoW)

| #    | Item                                                                        | Linked to                  | Priority | Est. (SP) | Iteration |
| ---- | --------------------------------------------------------------------------- | -------------------------- | -------- | --------- | --------- |
| B-01 | Project setup: Vite + React + Tailwind + ESLint/Prettier, `base: './'`      | NFR-07                     | Must     | 2         | 1         |
| B-02 | i18next setup: 3 locale JSONs, language detector, localStorage, fallback EN | FR-07, FR-08, US-02, US-03 | Must     | 3         | 1         |
| B-03 | Header + language switcher + desktop nav + smooth scroll                    | FR-01, FR-02               | Must     | 3         | 1         |
| B-04 | Hero section + CTA                                                          | FR-03, US-01               | Must     | 2         | 1         |
| B-05 | About section (bio, education, skills)                                      | FR-04                      | Must     | 2         | 1         |
| B-06 | Projects section + `projects.json` data + ProjectCard                       | FR-05, US-04               | Must     | 3         | 1         |
| B-07 | Contact section + Footer                                                    | FR-06, FR-12, US-05        | Must     | 2         | 1         |
| B-08 | Responsive layout + mobile hamburger menu                                   | FR-10, NFR-01, US-06       | Must     | 3         | 1         |
| B-09 | First deploy to InfinityFree (smoke test)                                   | Deployment                 | Must     | 1         | 1         |
| B-10 | Accessibility pass: landmarks, skip-link, focus, contrast, aria             | NFR-03, US-07              | Must     | 3         | 2         |
| B-11 | Dynamic `<html lang>`, title, meta per language                             | FR-09                      | Should   | 1         | 2         |
| B-12 | Tests: Vitest + RTL for components and i18n (incl. key-parity test)         | NFR-09, R-01               | Must     | 5         | 2         |
| B-13 | Scroll-reveal animations with reduced-motion support                        | FR-11, US-08               | Could    | 2         | 2         |
| B-14 | Performance pass: image optimization, Lighthouse ≥ 90                       | NFR-04                     | Should   | 2         | 2         |
| B-15 | Security/privacy check: `npm audit`, rel attrs, HTTPS                       | NFR-05, NFR-06             | Must     | 1         | 2         |
| B-16 | Final deploy + README (build & deploy guide)                                | NFR-07                     | Must     | 1         | 2         |

## 6. Iteration Plan

### Iteration 1 – Core pages and i18n (B-01 … B-09, ≈ 21 SP)
**Goal:** a working, responsive, trilingual site deployed to InfinityFree.
**Definition of Done:**
- All sections render in KK, RU and EN.
- The language persists across visits.
- The layout works at 320px through 1920px.
- `npm run build` succeeds.
- The site is reachable on the InfinityFree URL.

**Demo:** switch languages live, resize the viewport, and open the deployed URL.

### Iteration 2 – Accessibility, testing and animations (B-10 … B-16, ≈ 15 SP)
**Goal:** a quality-hardened, accessible, tested and polished release.
**Definition of Done:**
- Lighthouse scores: Accessibility ≥ 95, Performance ≥ 90, Best Practices ≥ 90.
- All tests pass with ≥ 70% coverage.
- axe reports 0 critical issues.
- `npm audit` shows no high or critical issues.
- Animations respect reduced motion.
- The final version is deployed and the README is complete.

**Demo:** a keyboard-only walkthrough, a test run, Lighthouse reports and the final live site.

