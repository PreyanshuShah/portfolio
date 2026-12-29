# Preyanshu Shah — Personal Portfolio

Personal developer portfolio and visual storytelling site for **Preyanshu Shah** — live at [https://preyanshushah.com.np/](https://preyanshushah.com.np/).

Built with **zero build dependencies** using semantic HTML5, layered CSS3, and native JavaScript ES Modules, deployed directly as static assets on **Cloudflare Workers**.

## Tech Stack

- **Markup:** Semantic HTML5 + JSON-LD `Person` structured data
- **Styling:** Modular CSS3 via `@import` layers (`tokens`, `base`, `layout`, `sections`, `components`, `responsive`)
- **Logic:** Native ES Modules (`<script type="module">`) with strict separation between data, rendering, utilities, and interactive features
- **Hosting:** Cloudflare Workers Static Assets ([wrangler.jsonc](wrangler.jsonc))
- **Tests:** Built-in Node.js test runner (`node --test`)

## Project Structure

```text
portfolio/
├── index.html                  # Semantic page shell, SEO metadata, JSON-LD, modal & audio elements
├── styles.css                  # Entry stylesheet importing layered CSS modules
├── wrangler.jsonc              # Cloudflare Workers static asset configuration
├── cv preyanshu shah.pdf       # Downloadable developer CV
├── assets/                     # Portrait, project visuals, gallery photos, video & audio
├── css/
│   ├── tokens.css              # Design tokens (dark/light themes, fonts, easing, layout vars)
│   ├── base.css                # Reset, typography utilities, grain/glow, buttons, keyframes
│   ├── layout.css              # Header, mobile drawer, hero, marquee, contact & footer
│   ├── sections.css            # About, Tech Stack, Case Studies, Beyond the Code, Timeline
│   ├── components.css          # Custom cursor, Case Study modal, floating sound pill
│   └── responsive.css          # Breakpoints & prefers-reduced-motion overrides
├── js/
│   ├── main.js                 # Bootstrapper coordinating renderers and feature controllers
│   ├── constants.js            # Shared timings, breakpoints, canvas & observer configuration
│   ├── data/                   # Single source of truth for all static portfolio content
│   │   ├── profile.js          # Identity, roles, social links & navigation items
│   │   ├── skills.js           # Core stack (10) & complete categorized toolkit (36)
│   │   ├── projects.js         # All 6 featured case studies
│   │   ├── gallery.js          # Beyond the Code photos & storytelling video
│   │   └── journey.js          # Work, education & certifications timeline
│   ├── render/                 # Safe DOM renderers (no unescaped innerHTML)
│   │   ├── skillsView.js
│   │   ├── projectsView.js
│   │   ├── galleryView.js
│   │   └── journeyView.js
│   ├── features/               # Focused interactive modules
│   │   ├── theme.js            # Dark/light toggle with localStorage persistence
│   │   ├── clock.js            # Live Asia/Kathmandu (NPT) clock
│   │   ├── heroCanvas.js       # Interactive cursor-reactive constellation canvas
│   │   ├── roleRotator.js      # Rotating hero eyebrow roles
│   │   ├── cursor.js           # Custom cursor dot/ring (fine pointers only)
│   │   ├── magnetic.js         # Magnetic button hover response
│   │   ├── navigation.js       # Active section scroll-spy & mobile drawer
│   │   ├── scrollEffects.js    # Header blur, progress bar, parallax & timeline spine
│   │   ├── skillsFilter.js     # Category filter, spotlight hover & CDN icon fallback
│   │   ├── timelineFilter.js   # Segmented filter tabs with sliding pill indicator
│   │   ├── projectModal.js     # Accessible slide-over case study drawer
│   │   ├── clipboard.js        # One-click copy email with fallback
│   │   └── audioDirector.js    # Background soundtrack ↔ video scroll-driven audio handoff
│   └── utils/
│       └── dom.js              # Query, safe element creation, clipboard & media-query helpers
└── tests/
    └── portfolio.test.mjs      # Automated integrity tests (data, assets, CSS, security, JS syntax)
```

## Updating Content

All portfolio data lives in `js/data/`:
- Edit **bio / socials / availability** → `js/data/profile.js`
- Add or update **skills** → `js/data/skills.js`
- Add or edit **projects** (updates both showcase and modal automatically) → `js/data/projects.js`
- Update **Beyond the Code** media → `js/data/gallery.js`
- Update **work / education / certifications** → `js/data/journey.js`

## Local Development

No installation or build step is required. Serve the directory with any static HTTP server (required for ES Modules):

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

## Running Checks & Tests

Run the zero-dependency verification suite with Node.js (v18+):

```bash
node --test tests/portfolio.test.mjs
```

This validates:
- Data integrity (unique IDs, exact 36 technologies, 10 core technologies, 6 projects, 4 gallery items, 4 certifications)
- Presence of every referenced asset (`assets/*` and CV PDF)
- CSS brace balance across `styles.css` and all `css/*.css` layers
- Security hygiene (`noopener noreferrer` on all `target="_blank"` links, zero inline event handlers)
- Absence of dead placeholder CSS rules and broken local imports

## Build & Deployment

This project has **no build step** and deploys directly via **Cloudflare Workers Static Assets** configured in `wrangler.jsonc`:

```bash
npx wrangler deploy
```

No environment variables or API secrets are required.

## Browser Notes

- **Background audio:** Unmuted audio autoplay is blocked by modern browsers until a visitor interacts with the page; `audioDirector.js` attempts playback on load, unlocks on first interaction, and hands audio off cleanly to the `04 / Visual Storytelling` video while it is in view.
- **Audio licensing:** Verify licensing rights before hosting copyrighted audio files publicly at `assets/bg-music.mp3`.
