# personal-website

Personal website of **Amir Zholdassali**, an Information Systems student at KBTU (TSIS #01).
Built with React + Vite + Tailwind CSS + i18next (Kazakh / Russian / English).

## Scripts
| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run test` / `npm run test:watch` | Run Vitest + React Testing Library tests |
| `npm run coverage` | Tests with coverage report (`coverage/index.html`, 70% threshold) |
| `npm run lint` / `npm run format` | ESLint / Prettier |

## Project structure
- `src/components/` – Header, LanguageSwitcher, Hero, About, Projects, ProjectCard, Contact, Footer
- `src/locales/{kk,ru,en}.json` – all UI text (keys must stay identical across files)
- `src/data/projects.json` – project list (text lives in locales under `projects.items.<id>`)
- `src/data/profile.json` – email, social links, skills
- `src/i18n.js` – i18next setup (localStorage → browser language → EN fallback)

## Deploy to InfinityFree
1. `npm run build`
2. Upload the **contents** of `dist/` (not the folder itself) to `htdocs/` through FTP or the File Manager.
3. Delete the default `index2.html` placeholder from `htdocs/`.

Docs: [REQUIREMENTS.md](REQUIREMENTS.md) · [DESIGN.md](DESIGN.md)
