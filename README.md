# SEJ Design System

A design system for **Search Engine Journal** — the editorial home for SEO, PPC, content, social, and AI-search professionals since 2003.

> _"In a world ruled by algorithms, SEJ brings timely, relevant information for SEOs, marketers, and entrepreneurs to optimize and grow their businesses — and careers."_

## About the brand

Search Engine Journal (SEJ) is a 20+ year editorial publication for digital marketers. Its audience is almost 70% manager-or-above: in-house marketers (48%), agencies (30%), freelancers (24%). The brand's positioning is **"Where Marketers Find Clarity in Complexity"** — trusted authority, practical how-tos, and breaking news. Published by Alpha Brand Media.

Products represented in this design system:
- **searchenginejournal.com** — the flagship editorial site (news, guides, columns, webinars, ebooks, podcast).
- **SEJ Today Newsletter** — weekday email to ~70K+ subscribers.
- **Media kit / sponsorship materials** — print-oriented decks and rate cards.

## Sources used

- **`assets/source-pdfs/Visual Brand Guide - Basic.pdf`** — the official brand guide. Defines logo variants, logo usage rules, primary + secondary color palette, and web/secondary typography.
- **`assets/source-pdfs/2026 Media Kit.pdf`** — 2026 advertising/sponsorship packet. Source for product names, audience stats, voice/tone examples.
- **[searchenginejournal.com](https://www.searchenginejournal.com/)** — live website. Source for real article cards, navigation IA, category taxonomy, newsletter CTA copy, byline/meta pattern.
- **Provided PNGs in `uploads/`** — primary/secondary/icon logos in black, white, and all-white.

## Index of this system

- `README.md` — this file
- `colors_and_type.css` — all design tokens (colors, type scale, spacing, radii, shadows, motion, semantic vars)
- `SKILL.md` — agent-skill manifest for Claude Code / skill invocation
- `assets/logos/` — primary (stacked), secondary (horizontal), icon — black/white/all-white variants
- `assets/source-pdfs/` — original brand guide + media kit for reference
- `preview/` — tiny HTML cards used to populate the Design System tab (type specimens, color swatches, components, logo usage)
- `ui_kits/website/` — a high-fidelity recreation of the SEJ editorial website with reusable JSX components (`Header`, `ArticleCard`, `NewsletterCTA`, `WebinarCard`, `Hero`, `Eyebrow`, `Footer`) and a working `index.html` click-thru

---

## CONTENT FUNDAMENTALS

**Voice:** confident, practical, journalistic. Authoritative but not academic. SEJ is the _industry's trusted editor_ — they report, explain, and prescribe. The tone leans active and declarative rather than hedged.

**Person:** Headlines and article copy are mostly third-person reporting ("Google Ads Posts GEO Partner Manager Role"). Marketing/sales copy shifts to **"you"** addressing the reader as a professional ("Reach our most loyal audience"; "Let your brand be the first thing our readers see"). **"We"** is used when SEJ speaks as a team ("We'll host and promote your resource…", "We take care of all the promo…").

**Casing:** Headlines use **Title Case** (Associated Press style), with small words lowercase: "Why Great Content Is No Longer Enough & What Beats It In AI Search". Navigation is Title Case. Category eyebrows are ALL CAPS or Title Case depending on placement. Button labels are Title Case ("Register Now", "Download Now", "Read the Article").

**Length:** headlines are long and information-dense — 8–14 words is common, which matches how they're read on category pages. Deks/subtitles are one tight sentence explaining the stake for the reader.

**Specific patterns observed:**
- **Byline format:** `By [Author Name]` with small 65×65 circular author photo; "min read" + "K Reads" + relative time ("4 hours ago") in tertiary meta.
- **Category tags** above the headline, usually 1–2 tags, Title Case, linking to the category.
- **Column branding:** recurring columns carry their own tag — "Ask an SEO", "Ask a PPC", "Enterprise SEO Column", "PPC Pulse", "Search Visibility & Value With Bill Hunt".
- **Ampersands (&) are common in headlines** — "Reporting Uncertainty Without Losing Credibility", "Why Google Has Changed & Who's Really Paying for It". They compress headlines and feel editorial.
- **Question-form headlines** are common for columns: "Should You Use Auto-Generated Creative?", "Does AI Actually Reward Quality Content?"
- **Em-dashes** and colons to stack two ideas: "68 Million AI Crawler Visits Show What Drives AI Search Visibility".
- **Pricing copy is plain and transparent:** "Starting at $5,000/week", "Inquire for rates", "Min. Guarantee: 500 global leads".

**Emoji:** effectively **never** used. Not in headlines, CTAs, nav, or marketing copy. The brand is sober/professional.

**Numbers & stats:** Hard numbers are part of the house style and are foregrounded ("70K+ subscribers", "1.5M pageviews", "68 Million AI Crawler Visits"). Use abbreviations: `1.5M`, `70K+`, `$25,000`.

**Taboos:**
- Don't write cutesy marketing fluff ("✨ unlock your potential ✨" is off-brand).
- Don't use exclamation marks outside CTAs / newsletter invites.
- Don't hedge ("might possibly maybe"). Be direct.

---

## VISUAL FOUNDATIONS

**Colors.** The palette is tight: near-black ink `#252525`, soft paper `#f1f2f2`, and the signature **SEJ green `#5ec82a`** as a bold accent (the "J" in the logo is this color). Secondary palette adds deep forest `#0b1612` and `#11342b` for dark sections, a slightly deeper `#229850` emerald for links-on-light, plus two grays (`#bfc1c5`, `#e8e8e8`) for borders/dividers. **No gradients**, **no purple**, **no rainbow badges** — the green does all the accent work.

**Type.** Inter drives all digital UI and headlines (Semi Bold / Bold / Extra Bold for headlines; Regular for body UI). Lora (serif) handles article body text and pull quotes for editorial warmth. Neue Haas Grotesk Display is the print-deck headline face (we substitute Inter for web — **flagged below**).

**Hierarchy.** Headlines are heavy (Inter 700/800) with tight letter-spacing (-0.02em) and short line-height (1.05–1.2). Body copy in Lora loosens up to 1.65 line-height at 18px for long-form reading. Eyebrow labels (category, column) are small, all-caps, wide-tracked (+0.18em) — a consistent editorial signal.

**Spacing.** 8pt base grid (`4, 8, 12, 16, 24, 32, 48, 64, 96`). Editorial density: article cards use `24px` inner padding; newsletter CTAs use `32–48px`; section gaps are `64–96px`.

**Backgrounds.** Predominantly **white or paper (`#f1f2f2`)**. Dark sections (newsletter footer, hero takeovers) use forest deep `#0b1612` with green accent type. **No illustrations, no patterns, no textures** — photography and screenshots carry the visual load. Hero images on articles are full-color photos or flat infographic-style illustrations produced per-article (not a brand library).

**Imagery vibe.** Article lead images skew editorial + direct: product screenshots, stock photography of professionals at screens, simple data-viz illustrations, author portraits. Warm and neutral, never moody or dark. Author thumbnails are always perfect 65×65 circles.

**Animation.** Minimal and functional. Subtle opacity/underline on link hover; card image scale (~1.02) on hover is common. No big entrance animations, no parallax. Durations 120–200ms with an ease-out curve. The vibe is "news publication", not "product showcase".

**Hover states.** Links: underline appears (or thickens to 2px) with a 3px underline-offset. Card titles: nudge toward the accent emerald `#229850`. Buttons: slight darkening of fill (green → deeper green) or inversion (outline → filled).

**Press states.** Buttons shrink ~1% and darken fill one step; no bounce or overshoot.

**Borders.** Hairline `1px solid #e8e8e8` for dividers and card outlines. Stronger `1px solid #bfc1c5` for input fields. Dividers between article blocks are often simple `1px` rules in mist gray. The occasional accent: a 3px **green left-bar** on pull quotes and featured callouts — used _sparingly_ (this is the only "colored left-border" permitted, because it matches the logo "J"). 

**Shadows.** Very restrained. A soft `0 2px 8px rgba(11,22,18,0.08)` for raised cards; bigger `0 10px 30px rgba(11,22,18,0.12)` only on modals / menus. No neon glows, no inner shadows. Focus rings are a 3px green-tinted halo.

**Transparency / blur.** Used on the sticky header (white with a subtle blur behind it when scrolled). Otherwise opaque.

**Corner radii.** Small and businesslike: `4–6px` for buttons and cards, `2px` for inputs, `999px` for pill tags (category tags, newsletter entry "Subscribe" button). **No overly rounded "bubbly" cards.**

**Cards.** Most article cards are essentially: 16:9 image on top, category eyebrow, headline in Inter 700, single-line dek in secondary text, byline row with avatar + meta. No heavy shadow, no border, no colored backgrounds — the image itself supplies contrast against the paper canvas. A 1px hairline appears on hover.

**Layout rules.**
- Fixed 1240px max container for editorial pages; 720px reading measure for article body.
- Sticky top header with logo left, nav center, Subscribe CTA right.
- Asymmetric grids on category pages (1 feature + N list items).
- Ads are clearly labeled "Advertisement" in small caps above the unit — never pretend they're editorial.

**Protection.** Logos always sit on solid backgrounds with sufficient clear space (roughly the height of the "S" around all sides). Logos are never rotated, recolored, or placed on busy imagery — the brand guide is explicit about this.

---

## ICONOGRAPHY

SEJ's product surfaces use **line/stroke icons** at consistent weight, plus recognizable **third-party social logos** in the footer (Google News, LinkedIn, YouTube, Facebook, Twitter/X, Bluesky, Instagram, Reddit, Pinterest, RSS). The site itself ships custom icons via the theme; we have not imported them into this project.

**Our approach in the system:**
- **Lucide Icons** (CDN) is the specified substitute for UI icons (chevrons, arrow-right, search, menu, user, bookmark, share, clock, play). Lucide's stroke-weight (~1.5–2px) and geometric style match the SEJ aesthetic closely. 🚩 **This is a substitution** — if the team has a canonical icon pack, swap it in and update this doc.
- **Social/brand logos:** use **Simple Icons** (CDN) for Twitter, LinkedIn, Facebook, YouTube, Reddit, Bluesky, Instagram, Pinterest, RSS, Google — monochrome SVGs that can be tinted to SEJ ink or green.
- **No emoji** anywhere in product or marketing UI. Do not substitute emoji for icons, ever.
- **No unicode character icons** (✓, →, ★, etc) as interface elements. Use real SVG icons.
- **Brand logos** (the SEJ wordmark and J-icon) live in `assets/logos/` as PNG. Use the **icon** version only when space is constrained (favicon, profile image, app icon ≤ 64px) — per the brand guide. Use the **primary stacked** logo for presentations/covers; **secondary horizontal** for web headers and email signatures.

CDN references used in our UI kit:
```html
<!-- Lucide, line icons -->
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<!-- Simple Icons, brand logos -->
<!-- Fetched per-brand from https://cdn.simpleicons.org/{slug}/{color} -->
```

---

## Font substitutions — flag for the user

| Role | Spec'd font | Used in this system | Notes |
|---|---|---|---|
| Primary UI / Headlines | Inter | ✅ Inter (Google Fonts) | 1:1 match |
| Body / Editorial | Lora | ✅ Lora (Google Fonts) | 1:1 match |
| Print / Display | **Neue Haas Grotesk Display** | ⚠️ Inter (fallback) | Neue Haas is licensed — please supply the `.woff2` files and we'll wire them into `/fonts`. |

---

## How to use this system

For any SEJ-branded artifact:
1. Link `colors_and_type.css` — gives you every token as a CSS var.
2. Pull logos from `assets/logos/` — prefer secondary (horizontal) for web, icon for tight spaces.
3. Match the voice in **Content Fundamentals**: Title Case headlines, declarative, no emoji, ampersands OK.
4. Reuse the JSX components in `ui_kits/website/` when mocking up editorial surfaces.
