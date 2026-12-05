# TSIS #01 — Vibe-Coded Personal Website: Final Report

**Student:** Amir Zholdassali — Information Systems, KBTU
**Project:** Personal website (React + Vite + Tailwind CSS + i18next, KK / RU / EN)
**Repository:** [github.com/AmirZholdasali/tsis-1-personal-website](https://github.com/AmirZholdasali/tsis-1-personal-website)
**Live site:** [amir-tsis-freedev-app.rf.gd](https://amir-tsis-freedev-app.rf.gd/)

| Task | Status | Main evidence |
|---|---|---|
| T1 Requirements & Agile plan | Done | [REQUIREMENTS.md](REQUIREMENTS.md) |
| T2 Content & privacy | Done | §2 of this report, `src/locales/*.json`, `src/data/*.json` |
| T3 Software design (UML) | Done | [DESIGN.md](DESIGN.md) |
| T4 Vibe-coded implementation | Done | `src/`, §4 |
| T5 Multilingual & accessible UX | Done | `src/i18n.js`, §5 |
| T6 Testing, security & quality | Done | `src/__tests__/`, §6 |
| T7 Repo, AI workflow & agentic review | Done | §7 |
| T8 Deployment & reflection | Done | §8 |

---

## T1 — Requirements & Agile Plan

Full baseline: [REQUIREMENTS.md](REQUIREMENTS.md).

**Target audience:** teachers and assessors, recruiters and internship coordinators, classmates, and Kazakh-, Russian- and English-speaking visitors.

**Scope:** a single-page static site with Header, Hero, About, Projects, Contact and Footer, in three languages, responsive and accessible, hosted on InfinityFree. **Excluded:** backend, database, contact form that stores messages, CMS or blog, analytics or tracking cookies.

**Functional requirements (12):**
- FR-01: sticky header with navigation and a language switcher.
- FR-02: smooth scroll to a section, moving focus to it.
- FR-03: Hero with a call-to-action button.
- FR-04: About section.
- FR-05: Projects section rendered from JSON data.
- FR-06: Contact section (mailto and social links).
- FR-07: KK / RU / EN switching without reloading the page.
- FR-08: the language choice is saved and restored, with browser detection and an English fallback.
- FR-09: `<html lang>`, title and meta description follow the language.
- FR-10: hamburger menu on mobile.
- FR-11: scroll-reveal animations.
- FR-12: footer with the year and a "back to top" link.

**Non-functional requirements (9):**

| ID | Area | Target |
|---|---|---|
| NFR-01 | Responsiveness | Works from 320 to 1920 px wide |
| NFR-02 | Usability | Every section reachable in one click |
| NFR-03 | Accessibility | WCAG 2.1 AA, Lighthouse Accessibility ≥ 95 |
| NFR-04 | Performance | Lighthouse ≥ 90, JS ≤ 150 KB gzipped |
| NFR-05 | Privacy | No cookies or trackers |
| NFR-06 | Security | HTTPS, `noopener`, clean `npm audit` |
| NFR-07 | Maintainability | Linting and a README |
| NFR-08 | Compatibility | Current major browsers |
| NFR-09 | Testability | Test coverage ≥ 70% |

**User stories:** US-01 to US-08, with 15 Given/When/Then acceptance criteria (AC-01 to AC-15). They cover the quick introduction, language switching, the remembered language, browsing projects, contact, mobile navigation, keyboard and screen-reader access, and reduced motion.

**Backlog and iterations (MoSCoW, 16 items, about 36 story points):**
- **Iteration 1 — core pages and i18n (B-01 to B-09):** project setup, i18next, all sections, responsive layout, first deployment.
- **Iteration 2 — accessibility, testing and animations (B-10 to B-16):** accessibility pass, dynamic `lang` and meta tags, the test suite, scroll-reveal animations, the performance, security and privacy pass, final deployment and README.

Both iterations were delivered. An extra review-and-fix loop (§7) ran after Iteration 2.

---

## T2 — Content & Privacy

### Content inventory
| Content | Source | Location | Languages |
|---|---|---|---|
| Name, title, tagline | Provided by the student | `locales/*.json` → `hero` | KK / RU / EN |
| Bio | Provided by the student | `locales/*.json` → `about.bio` | KK / RU / EN |
| Education (KBTU, Information Systems; previously School №84) | Provided by the student | `about.education`, `about.previousEducation` | KK / RU / EN |
| Achievements (2 items) | Provided by the student | `about.achievements` | KK / RU / EN |
| Future plans | Provided by the student | `about.future` | KK / RU / EN |
| Technical skills (Java, Python, Spring, Django, Git & GitHub) | Provided by the student | `data/profile.json` → `skills` | Proper nouns, not translated |
| Descriptive skill ("AI-assisted development") and interests | Provided by the student | `about.skills`, `about.interests` | KK / RU / EN |
| Projects: Hotel Booking Microservices, University System, Personal Website | IDs, tech and links from the student; descriptions drafted by AI and reviewed by the student | `data/projects.json` and `projects.items.*` | KK / RU / EN |
| Contact: public email, GitHub, Telegram | Provided by the student | `data/profile.json` | — |

### Privacy classification
| Data | Classification | Decision |
|---|---|---|
| Full name, university, programme, former school number | Public | Published |
| Email address | Public by the student's choice | Published as a `mailto:` link. The student was warned it will be visible to anyone |
| GitHub and Telegram usernames | Public | Published |
| Phone number, home address, date of birth | Private | **Omitted** |
| Grades, GPA, student ID, IIN | Private or sensitive | **Omitted** |
| Personal photos | Not needed | **Omitted** |
| Visitor data | — | **None collected.** There are no cookies, analytics or forms. `localStorage` holds only the language code (`i18nextLng`) |

No real private data (grades, address, phone, identification numbers) is included anywhere in the site or the repository.

---

## T3 — Software Design

Diagrams (Mermaid): [DESIGN.md](DESIGN.md).

**Component diagram:**
- `main.jsx` initializes the **i18n layer**: `i18next`, `react-i18next` and the browser language detector, with three bundled locale files and the language saved in `localStorage`.
- It then renders `App`, which contains `Header` (with `LanguageSwitcher`), `Hero`, `About`, `Projects` (which maps over `projects.json` to render `ProjectCard` items), `Contact` and `Footer`.
- Every component reads its text through `useTranslation()`.
- The switcher calls `i18n.changeLanguage()`.
- Sections use the `useReveal` hook for animations.

**Deployment diagram:**
1. Source code moves between the developer PC and GitHub with `git push` / `git pull`.
2. On the PC, Node.js and Vite run `npm run test` and `npm run build`, producing the `dist/` folder.
3. The contents of `dist/` are uploaded over FTP or the File Manager to InfinityFree `/htdocs` (Apache, free SSL).
4. Visitors' browsers download the static files over HTTPS and run the React app.

**Design decisions:**
- One page with anchor navigation, so no router or `.htaccess` rewrites are needed on InfinityFree.
- `base: './'` so asset paths stay relative.
- Text kept in JSON, separate from the UI, so content can change without touching components.

---

## T4 — Vibe-Coded Implementation

### Stack
| Layer | Technology |
|---|---|
| UI | React 19 (function components and hooks) |
| Build | Vite 8 (`base: './'`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), mobile-first |
| i18n | i18next, react-i18next, i18next-browser-languagedetector |
| Quality | ESLint 10 (react-hooks, react-refresh), Prettier |
| Testing | Vitest 5, React Testing Library, jsdom, `@vitest/coverage-v8` |

### Structure
```
src/
  components/  Header, LanguageSwitcher, Hero, About, Projects, ProjectCard,
               Contact, Footer, Section, Reveal, ExternalLink
  hooks/       useReveal.js (IntersectionObserver + reduced motion)
  locales/     kk.json, ru.json, en.json
  data/        profile.json, projects.json
  i18n.js      i18next configuration + <html lang>/title/meta sync
  __tests__/   10 test files
```

### AI prompts used (Claude Code)
The work was driven by short, structured prompts. Each one ended with an explicit approval gate.

1. **Planning (T1 + T3):** *"Start TSIS #01 … React, Vite, Tailwind, i18next (KK, RU, EN) … deployed to InfinityFree. Task #01: audience, goals, scope, constraints, risks, exclusions; ≥ 8 FR and ≥ 6 NFR; ≥ 6 user stories with Given/When/Then; prioritized backlog and 2 iterations. Task #03: Mermaid component and deployment diagrams. Wait for my approval before writing any code."*
2. **Iteration 1:** *"Initialize Vite + React + Tailwind + ESLint/Prettier with `base: './'`; set up i18next with kk/ru/en and the content below; language detector and localStorage; build Header (with language switcher), Hero, About, Projects, Contact, Footer; `projects.json`; responsive hamburger menu; run `npm run build`."* The prompt included the student's bio, education, achievements and plans in all three languages.
3. **Fix request:** *"npm run dev didn't work."* Claude found the cause: the command was run in the parent folder, which has no `package.json`. It added a wrapper `package.json` so scripts work from both folders.
4. **Iteration 2:** *"Accessibility (semantic HTML, aria, focus rings, skip link, contrast check); Vitest + RTL tests for the core components, the language switcher and locale key parity, > 70% coverage; scroll-reveal with IntersectionObserver respecting prefers-reduced-motion; run test, lint, build. Do NOT commit."*
5. **Review loop and report:** the external Codex findings were pasted into Claude Code, verified, fixed (§7), and this report was written.

### Build size (final, after review fixes)
| File | Raw | Gzipped |
|---|---|---|
| `index.html` | 0.61 KB | 0.38 KB |
| CSS | 24.06 KB | 5.30 KB |
| JS | 304.54 KB | **96.01 KB** (budget 150 KB) |

After Iteration 2 the JS bundle was 95.9 KB gzipped. The review fixes added about 0.1 KB.

---

## T5 — Multilingual & Accessible Experience

### Multilingual (KK / RU / EN)
- **One JSON file per language** (`src/locales/{kk,ru,en}.json`), all with the same key structure. Components never contain hard-coded UI text.
- **Language detection order:** first `localStorage` (the saved choice), then the browser language, then English. Regional codes are mapped to the base language (`ru-RU` → `ru`), and unsupported ones fall back (`de` → `en`).
- **Persistence:** switching language writes `i18nextLng` to `localStorage`, and it is restored on the next visit (FR-08).
- **Document sync:** on every change, `<html lang>`, `document.title` and `<meta name="description">` are updated (FR-09). Screen readers therefore switch pronunciation correctly.
- **Switcher:** three buttons (ҚАЗ / РУС / ENG) in a labelled group. Each has `aria-pressed` and a `lang` attribute, and the full language name appears as a tooltip. The switcher is visible on every screen size, including mobile.
- **Data and translations kept separate:** `projects.json` holds IDs, tech and links. Titles and descriptions are in the locale files under `projects.items.<id>`. A test makes sure every project has translations in every language.

### Accessibility (target: WCAG 2.1 AA)
| Feature | Implementation |
|---|---|
| Skip link | "Skip to content" is the first focusable element. It is visually hidden until focused and jumps to `<main id="main" tabIndex=-1>` |
| Landmarks and headings | `header`, `nav` (labelled), `main`, labelled `section` regions, `footer`; one `h1`, an `h2` per section, `h3` per card |
| Focus | Visible sky-blue `:focus-visible` ring on every interactive element, plus a global fallback. Nav links move focus to the target section (FR-02) |
| Mobile menu | `aria-expanded` and `aria-controls`; closes on link click or `Esc`, and `Esc` returns focus to the toggle button |
| Links | External links have `target="_blank"` and `rel="noopener noreferrer"`, plus a screen-reader note "(opens in a new tab)". Project links include the project title in their accessible name |
| Decorative graphics | All SVG icons and arrows are `aria-hidden` |
| Colour contrast | 11 colour pairs checked automatically against the Tailwind v4 OKLCH palette; all ≥ 4.5:1 |
| Reduced motion | `prefers-reduced-motion: reduce` turns off smooth scrolling and reveal animations. Hidden states use Tailwind's `motion-safe:` variant, so content is never hidden for these users |
| Responsive | Mobile-first layout from 320 px; long email addresses wrap instead of overflowing |

**Scroll-reveal (FR-11):** the `useReveal` hook uses an `IntersectionObserver`. Each element animates once (fade + 24 px slide, 700 ms), then the observer disconnects. Project cards are staggered by 120 ms. If the browser has no `IntersectionObserver`, the content is simply shown.

---

## T6 — Testing, Security & Quality

### Automated tests (Vitest + React Testing Library)
**59 / 59 tests passed in 10 files.** After Iteration 2 there were 53. Six were added during the review loop.

| File | Covers |
|---|---|
| `locales.test.js` | Key parity between en, ru and kk (risk R-01); no empty strings; list lengths match; every project translated |
| `i18n.test.jsx` | Switching changes the text, `<html lang>`, title, meta and `localStorage`; `aria-pressed`; fallbacks |
| `Header.test.jsx` | Nav targets, switcher group, hamburger open/close, `Esc` with focus return |
| `Hero.test.jsx` | One `h1`, title and tagline, CTA targets |
| `About.test.jsx` | Bio, education, achievements, skills and interests, translated skills |
| `Projects.test.jsx` | One card per project, translated text, ≥ 1 link per card, unique link names, safe new-tab links, demo link only when set |
| `Contact.test.jsx` | `mailto:` link, social links |
| `App.test.jsx` | Landmarks, skip link first in Tab order, heading order, hidden SVGs, footer, nav moves focus (desktop and mobile) |
| `Reveal.test.jsx` | Hidden until in view; reveals once; reduced motion and missing-observer fallbacks; stagger delay |
| `contrast.test.js` | WCAG AA contrast for 11 colour pairs |

### Coverage (`npm run coverage`, threshold 70%)
| Statements | Branches | Functions | Lines |
|---|---|---|---|
| **100%** (89/89) | **93.3%** (42/45) | **100%** (40/40) | **100%** (82/82) |

### Security and privacy
- `npm audit`: **0 vulnerabilities**.
- No `dangerouslySetInnerHTML`. All text is rendered through React, which escapes it.
- All external links use `rel="noopener noreferrer"`, and this is checked by tests.
- No cookies, analytics or third-party scripts. The only stored value is the language code.
- HTTPS is provided by InfinityFree's free SSL. It was verified on the live URL: the certificate is valid and the TLS check passes.

### Static quality
- ESLint: **0 errors, 0 warnings**.
- Prettier applied to all of `src/`.
- `npm run build`: succeeds.

### Lighthouse (mobile)
| Category | Target | Actual |
|---|---|---|
| Performance | ≥ 90 | **34** — target not met (see below) |
| Accessibility | ≥ 95 | **95** — met |
| Best Practices | ≥ 90 | **100** — met |
| SEO | ≥ 90 | **91** — met |

Measured on the live InfinityFree site in Chrome DevTools, mobile mode.

**Why Performance is 34 (NFR-04 not met on this host):** the low score comes from the hosting, not the app bundle.
- On every request without its `__test` cookie, InfinityFree's free plan first serves an anti-bot challenge page. That page loads `/aes.js`, computes a cookie in JavaScript, and then redirects to `?i=1`. We confirmed this with `curl` on the live URL: it returns an 854-byte challenge page, not `index.html`.
- Lighthouse runs in a clean profile with no cookies, so it always measures the challenge script, the redirect, and then the real page, all on a free shared server. This delays First Contentful Paint and Largest Contentful Paint.
- The app's own budget is met: 96 KB gzipped JS (limit 150 KB), 5.3 KB CSS, no images, no web fonts.
- This is a known limitation of the hosting constraint chosen in T1 (risk R-02).
- Ways to improve it: measure the local production build with `npm run preview` and Lighthouse for comparison, or move to a static host without the challenge (GitHub Pages, Netlify or Cloudflare Pages). Code splitting the i18n bundles would help only slightly, because the redirect dominates.

---

## T7 — Repository, AI Workflow & Agentic Code Review

**Repository:** [github.com/AmirZholdasali/tsis-1-personal-website](https://github.com/AmirZholdasali/tsis-1-personal-website)
Contents: source code, `REQUIREMENTS.md`, `DESIGN.md`, `README.md` (scripts and deployment steps), and this report. `node_modules`, `dist` and `coverage` are ignored by git.

### AI workflow
1. **Builder agent: Claude Code (Claude Opus 5.5).** It wrote the requirements, design, code, tests and documentation from the prompts in §4. Each step ended with a human approval gate: plan approval, then Iteration 1 approval, then Iteration 2 review, with no commits until the student reviewed. Claude ran the real commands (`npm run build`, `test`, `lint`, `audit`) and reported their actual output instead of assuming success.
2. **Human in the loop (the student).** Approved each phase, supplied personal content in three languages, replaced placeholder links and email, and deployed the site.
3. **Independent reviewer agent: Codex.** Reviewed the working tree after Iteration 2, without access to the builder's reasoning.
4. **Verification loop.** Claude Code checked each Codex finding against the source code before changing anything. It fixed the confirmed issues, added tests that would have caught each one, and re-ran the full quality gate.

Before the external review, Claude Code had already caught one problem itself. The student renamed the project IDs in `projects.json`, but the locale files still used the old IDs, so cards would have shown raw keys such as `projects.items.hotel-booking-microservices.title`. The missing translations were added, plus a test that fails if this ever happens again.

### Codex review analysis
| # | Codex finding | Claude's verdict | Action |
|---|---|---|---|
| 1 | Header navigation scrolls but doesn't move focus; the mobile handler hides the activated link (Medium) | **Agree, partially.** Desktop: modern browsers move the *sequential focus starting point* to the fragment target, so the next `Tab` already goes into the section. Focus itself did not move, though, and FR-02 explicitly requires it. Some screen readers also keep reading from the old position. Mobile: a real bug. Clicking a link hides the menu, which removes focus from the hidden link and drops it to `<body>`, so keyboard users lost their place | **Fixed.** Sections (`#top`, `#about`, `#projects`, `#contact`) now have `tabIndex={-1}`. Nav link clicks call `focusSection(id)`, which runs `element.focus({ preventScroll: true })`; normal fragment navigation (smooth scroll and URL hash) still happens. 3 tests added: desktop focus, mobile focus with the menu closing, and every section focusable |
| 2 | "AI-assisted development" stays English in KK and RU (Low) | **Agree.** Tech names (Java, Spring…) are proper nouns and correctly stay untranslated, but this label is a descriptive phrase | **Fixed.** Moved out of `profile.json` into `about.skills` in each locale (RU: «Разработка с помощью ИИ», KK: «ЖИ көмегімен әзірлеу»). Test added that switches to Russian and checks the label changes |
| 3 | All project source links have the same accessible name (Low) | **Agree, as an improvement rather than an AA failure.** WCAG 2.4.4 (Level AA) allows link purpose to come from context, and each link sits inside an `<article>` with the project heading. A screen-reader user viewing a *links list*, though, heard "Source code" three times, which fails 2.4.9 (AAA) and is a real usability problem | **Fixed.** Each link now includes the project title as hidden text (e.g. "Source code: Hotel Booking Microservices (opens in a new tab)"). The visible text is unchanged and still starts the accessible name (WCAG 2.5.3). Test added for unique names that include the title |
| 4 | Project tests pass even if a card has no links (Low) | **Agree.** The test was circular: the expected count came from the same data the component renders, so it could not detect a violation of AC-07 | **Fixed.** New test checks that each rendered `<article>` has at least one link, independent of the data |
| — | Security assessment: no evidence of opener exposure; dependency audit and HTTPS unverified | **Agree.** No false positives in the review | Gap filled: `npm audit` was run and reports 0 vulnerabilities (§6). HTTPS to be confirmed on the live URL |

**Result of the loop:**
- All 4 findings were confirmed. None were false positives.
- Finding 1 was valid but its desktop impact was smaller than described.
- After the fixes: 59/59 tests, 100% line coverage, 0 lint problems, 0 vulnerabilities, build succeeds.

One extra lesson: a regex typo in one new test (`/s+/` instead of `/\s+/`) made that test fail at first. It was caught because the suite was run, not assumed to pass, which is the reason the loop exists.

---

## T8 — Deployment & Reflection

**Live URL:** [amir-tsis-freedev-app.rf.gd](https://amir-tsis-freedev-app.rf.gd/)

### Deployment process (InfinityFree)
1. `npm run test`, `npm run lint` and `npm run build`: all must pass. `vite.config.js` uses `base: './'`, so asset paths are relative.
2. Log in to the InfinityFree control panel, then open the File Manager (or FTP: `ftpupload.net`, port 21).
3. Open `/htdocs` and delete the default placeholder `index2.html`.
4. Upload the **contents** of `dist/` (`index.html`, `favicon.svg`, `assets/`), not the `dist` folder itself.
5. Turn on the free SSL certificate and open the site over `https://`.
6. Smoke test: all sections load, language switching works and survives a reload, the mobile menu works, and the browser console has no 404 errors.

The live site was re-uploaded after the review fixes in §7. The Personal Website card links to both the repository and the live demo.

### Reflection
- **Requirements first paid off.** Writing FR, NFR and acceptance criteria before code gave every later step a checklist. Tests are named after the requirements they prove (FR-02, AC-12…), and the external review was judged against the same document. Codex's most important finding was a gap between FR-02 and the code.
- **Vibe coding needs gates, not blind trust.** The AI produced a working site quickly, but the value came from explicit approval points, from running real commands instead of trusting "it should work", and from reviewing what changed. Several problems were caught only because something was actually run: the wrong working folder for `npm run dev`, the project-ID / translation mismatch, a test that needed a `<meta>` tag in jsdom, and the regex typo.
- **A second AI reviewer is useful, but its findings must be verified.** Codex found real issues the builder missed, including a circular test. Checking each claim against the code still mattered: it showed the desktop part of finding 1 was smaller than stated, and that finding 3 was a usability gain rather than an AA violation. That changed how the fixes were prioritized and described.
- **Accessibility and i18n are easier to build in than to add later.** Keeping all text in locale files from the start made the three languages cheap. `lang` attributes, the skip link, focus handling and `motion-safe:` styles cost little in Iteration 2 because the structure was semantic from Iteration 1.
- **Static hosting constraints simplified the design.** A single page with anchor navigation, relative asset paths and no backend removed whole classes of deployment and security problems.
- **The hosting choice has a measurable cost.** Every code-side performance budget was met, but Lighthouse Performance on the live site is 34 because of InfinityFree's anti-bot redirect. A requirement such as "Lighthouse ≥ 90" depends on the environment as well as the code, so the risk register should have named this explicitly.
- **Next steps:** compare Lighthouse on a challenge-free static host (GitHub Pages or Netlify), run axe in a real browser, add an automated deployment (e.g. a GitHub Action that runs tests and uploads over FTP), and add Open Graph tags for link previews.
