# Mohamad Hazeem · Portfolio v2

A static GitHub Pages site. Serve the repository root over HTTP and open `index.html` in a current browser. This chapter worktree uses [localhost on port 8767](http://localhost:8767/). No build or package installation is needed. Keep `.nojekyll` at the root.

## Editing the story

| Where | What to edit |
| --- | --- |
| `index.html` | Chapter copy, navigation, role, impact figures, bid stages, wins, products, platforms, credentials, contact links and SEO metadata. Keep each section ID in sync with its navigation links. |
| `cv/index.html` | Source CV. Check engagement names, platforms and certification titles here when revising the public copy. |
| `docs/wins-by-office.json` | City coordinates and won opportunity counts. Keep the aggregate record in sync with the visible impact figures and metadata. Use only counts by office. The final entry with null coordinates supplies the other offices note. |
| `js/gallery.js` | Ordered slide entries with filename stem, kicker, title and caption. Match the two-digit position to the filenames under `assets/portfolio/`. Keep the diagrams illustrative and free of customer names. |
| `assets/portfolio/` | Pair each 2400 × 1350 WebP with a 960 × 540 version ending in `-thumb.webp`. The full image loads when the viewer opens. |
| `assets/logos/` | Client marks in SVG or WebP. Keep raster marks below 25 KB. Add a single image with `data-src`, a `--mark` height adjusted for visual weight and meaningful alt text to either of the two ribbons. The script duplicates each ribbon for continuous scrolling and hides the duplicates from assistive technology. |
| `assets/` | Replace the two PDF downloads under their existing filenames. The social card is `og.png` and the favicon is `favicon.svg`. |
| `css/style.css` | Brand tokens, 12-column layout, typography, breakpoints, motion preferences and all chapter styles. |

Keep the two roles and proof line in the hero in sync with the CV and impact totals. The Product Factory separates 15 products, two personal lab prototypes and three pre-sales tools. Buttons use `data-description` for their detail dialog. The four featured illustrations and seven platform drawings share the inline SVG base `#plinth` in `index.html`. Lab ideas are questions, separate from products and prototypes. Keep the platform proof lines and issuer counts in sync with the CV. The eight bid stages use the sequence in `portfolio/architecture/slides/02-pre-sales.html`. Each stage can contain a human review gate, an AI copilot or both. A stage with a `.gate` span gets a solid diamond. The single `.assist.shared` under stage 05 covers both proposals. The desktop pin ends with the eight stages in view.

## How it works

- `js/intro.js` draws the opening MH on a 2D canvas. It runs once per tab session, skips deep links and reduced motion, and exits on click or key. Clear the `mhSeen` session storage entry and reload the root to replay it.
- `js/webgl.js` uses Three.js r169 through the import map. A persistent orthographic scene projects three planes, line segments and a point cloud. The vertex shader handles parallax, packets, separation, numeral masks, ribbons and the closing monogram. Desktop glow is local to emissive points. The renderer limits DPR to 1.75, adapts to frame cost and pauses on visibility changes. Small screens use fewer than 12,000 points and omit bloom.
- `js/app.js` coordinates navigation, Lenis, the GSAP ticker, ScrollTrigger and lazy loading. Desktop sticky chapters use scroll progress for the layer labels, odometers and bid sequence. Narrow or short windows keep the chapters in normal flow. Reduced motion skips the intro, smoothing, pinning, animation and continuous rendering.
- `js/map.js` uses d3-geo, topojson-client and the world-atlas 50m countries file from jsDelivr. It samples projected land on a grid and projects office controls with the same Mercator transform. The city list and map markers are linked.
- The gallery supports dragging, swiping, horizontal wheel input and Shift + wheel. With focus on a slide or in the viewer, the arrow keys switch slides and Home and End jump to the first and last slide. Press Enter on the front slide to open the full-screen viewer. Zoom with the controls, wheel, pinch, double-click or + and −. On a portrait phone the viewer starts at the left edge with the slide fitted to the available height. Pan by dragging or using Shift + arrows. Press 0 to reset and Escape to close.
- Fonts come from Fontshare and Google Fonts. The libraries and world data require network access. All diagrams, documents and logos are served from this repository.

## AI twin

The inline console and the floating shortcut share one conversation. The page loads `js/config.js` then `js/chat.js?v=12` near the chat section. The system prompt in `js/chat.js` contains the profile facts. The first saved exchange plays on reveal. The five suggested questions have saved replies for previews and worker failures. Keep chip text in sync with the keys of the saved reply map.

The public configuration contains the Cloudflare Worker URL. Keep the Gemini secret in the worker environment. See `cloudflare-worker.js` for deployment instructions. The bundled worker allows the production origin and localhost or 127.0.0.1 on port 4173. The port 8767 preview uses saved replies. If the worker origin list changes, update the matching preview guard in `js/chat.js`.

## Release checks

1. Check the root and chapter links at 1440 × 900, 1920 × 1080 and 390 × 844. Try reduced motion, keyboard navigation, the map, gallery, both PDFs and the chat fallback. Test live replies on an allowed origin.
2. To refresh the social image, use headless Chromium at 1200 × 630 with CSS pixel scale. Wait for fonts, the hero and the name reveal. Hide the header, edge controls, launcher, cursor and hero buttons for the capture. Remove hero padding and the role’s bottom margin, then set the name to 94px and model width to 475px. Capture the viewport and optimise `assets/og.png` as an indexed PNG under 300 KB.
3. Bump the relevant `?v=` references for changed assets, including the Open Graph and Twitter image URLs. Publish the static tree through GitHub Pages. Local review captures live in the ignored `.agent-logs/shots-b3/` directory.
