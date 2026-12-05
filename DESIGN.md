# TSIS #01 – Task #03: Software Design (UML / Mermaid)

## Diagram 1: Component Diagram

```mermaid
flowchart TB
    subgraph Browser["«environment» Browser"]
        main["«entry» main.jsx<br/>(ReactDOM.createRoot)"]

        subgraph I18N["«provider» i18n Layer"]
            i18n["i18n.js<br/>i18next + react-i18next<br/>+ LanguageDetector"]
            kk[("locales/kk.json")]
            ru[("locales/ru.json")]
            en[("locales/en.json")]
            ls[("localStorage<br/>i18nextLng")]
        end

        subgraph AppTree["«component» App"]
            App["App.jsx<br/>layout + skip-link"]
            Header["Header<br/>nav + mobile menu"]
            LangSwitch["LanguageSwitcher"]
            Hero["Hero"]
            About["About"]
            Projects["Projects"]
            ProjectCard["ProjectCard"]
            Contact["Contact"]
            Footer["Footer"]
        end

        data[("data/projects.json")]
        hooks["hooks/useReveal<br/>(IntersectionObserver<br/>+ reduced-motion)"]
    end

    main -->|imports & initializes| i18n
    main -->|renders inside I18nextProvider| App
    i18n --- kk
    i18n --- ru
    i18n --- en
    i18n <-->|read/write language| ls

    App --> Header
    App --> Hero
    App --> About
    App --> Projects
    App --> Contact
    App --> Footer
    Header --> LangSwitch
    Projects -->|maps over| ProjectCard
    Projects -->|reads| data

    LangSwitch -. "i18n.changeLanguage()" .-> i18n
    Header -. "useTranslation()" .-> i18n
    Hero -. "useTranslation()" .-> i18n
    About -. "useTranslation()" .-> i18n
    Projects -. "useTranslation()" .-> i18n
    Contact -. "useTranslation()" .-> i18n
    Footer -. "useTranslation()" .-> i18n

    Hero -. uses .-> hooks
    About -. uses .-> hooks
    Projects -. uses .-> hooks
    Contact -. uses .-> hooks
```

## Diagram 2: Deployment Diagram

```mermaid
flowchart LR
    subgraph Dev["«device» Developer PC (Windows)"]
        src["«artifact» Source code<br/>src/, public/, locales/"]
        vite["«execution env» Node.js + Vite<br/>npm run test<br/>npm run build"]
        dist["«artifact» dist/<br/>index.html<br/>assets/*.js, *.css, images"]
        src --> vite
        vite -->|bundles, minifies, hashes| dist
    end

    subgraph GH["«cloud» GitHub"]
        repo["«repository» tsis-1<br/>main branch"]
    end

    subgraph IF["«server» InfinityFree Hosting (Apache)"]
        ftp["«protocol» FTP / File Manager<br/>ftpupload.net:21"]
        htdocs["«directory» /htdocs<br/>index.html + assets/"]
        ssl["Free SSL (HTTPS)"]
    end

    subgraph Client["«device» Visitor Browser"]
        spa["React SPA<br/>+ i18next (KK/RU/EN)"]
    end

    src <-->|git push / pull| repo
    repo -.->|clone on any machine| vite
    dist -->|upload contents of dist/| ftp
    ftp --> htdocs
    htdocs --> ssl
    ssl -->|HTTPS GET static files| spa
```

**Deployment notes:**
1. `vite.config.js` sets `base: './'` so asset paths work from the `htdocs` root.
2. Only the **contents** of `dist/` go into `htdocs`, not the `dist` folder itself. Delete InfinityFree's default `index2.html` placeholder.
3. The site is a single page with anchor navigation, so no SPA rewrite rules are needed. A small `.htaccess` can be added later for caching headers.

