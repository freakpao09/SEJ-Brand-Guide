# SEJ Website UI Kit

A high-fidelity recreation of **searchenginejournal.com** using reusable JSX components.

## Components

- `Header.jsx` — sticky top nav, logo + categories + subscribe CTA
- `Atoms.jsx` — `Eyebrow`, `CategoryTags`, `AuthorAvatar`, `Byline`
- `ArticleCard.jsx` — `default` / `list` / `feature` variants
- `Modules.jsx` — `WebinarCard`, `NewsletterCTA`, `ArticleView`
- `Footer.jsx` — dark forest-deep footer with sitemap columns

## Run

Open `index.html` directly — it loads React via unpkg, Babel transpiles the JSX in-browser, and Lucide supplies the icons. No build step.

## Click-thru flow

1. **Home** — hero + feature article + trending list + latest 3-column grid + 2-column (news feed + webinar / newsletter sidebar)
2. Click any category in the nav → **Category** page (filtered list view)
3. Click any article card → **Article reader** with pull quote, bylined meta, back link
4. Newsletter form is live — submits to a faux "You're in" state

## Cosmetic only

Data is hardcoded in `index.html` — this is a visual recreation, not production. Images are CSS gradients (real site uses per-article photos).
