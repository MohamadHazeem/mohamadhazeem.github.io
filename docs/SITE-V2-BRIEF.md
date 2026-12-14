# Brief: mohamadhazeem.github.io v2: a jaw-dropping personal site

## Goal
Rebuild the personal portfolio site at **Awwwards "Site of the Day" level**. A CIO, bid evaluator, recruiter or
Microsoft partner manager should feel within **5 seconds** that this is world-class and premium. Within **60 seconds**
they should understand two things:
- Mohamad Hazeem is a **Pre-Sales & Solution Architecture Lead** who contributed to **660+ won opportunities worth
  430M+ SAR (USD 115M+) for 190+ customers across the Gulf**;
- he also leads **Innovation & Adoption** at Netways: a team of five building AI agents, accelerators and Microsoft
  Marketplace products.

The current site (this repo) is good: Three.js particle world, GSAP, Lenis, AI twin chat. v2 must be clearly more
impressive, more cinematic and more credible, not a reskin.

## Where you work
- Only inside this folder: `~/Coding/mohamadhazeem.github.io-v2`, git worktree on branch `site-v2`. Do not commit; the
  orchestrator commits.
- A static server for this folder runs at **http://localhost:8765** (already started for you). Check your work there
  with your headless browser (Playwright MCP).
- **Do not** start servers or Docker containers, and do not open LibreOffice. Never read `.env*` files. Spawn no
  subagents.
- Static site, **no build step** (GitHub Pages). ES modules and an import map from CDNs (jsDelivr/unpkg/cdnjs) are fine:
  three.js (latest r16x/r17x), GSAP 3 + ScrollTrigger, Lenis, d3-geo + topojson-client if useful. Keep `.nojekyll`.

## Keep
- **Brand:**
  - background `#0b0b0d`, gold `#d9a44a` (gradients from about `#f3d08a` to `#a8741f`), warm off-white text;
  - fonts Clash Display (headings), Satoshi (body) and Instrument Serif italic (accent words), via the same Fontshare
    and Google CDN links.
- **AI twin:** `js/chat.js` + `js/config.js` + `cloudflare-worker.js`. Keep the facts and the worker contract
  unchanged. You may restyle and re-house the chat UI (see chapter 10). The bump is `chat.js?v=10`.
- **Assets:**
  - `assets/logos/*` (client logos already public on the site);
  - `assets/Mohamad-Hazeem-CV.pdf` and `assets/Mohamad-Hazeem-Architecture-Portfolio.pdf` (download links);
  - `assets/favicon.svg`.
- **Facts:** use only facts from `cv/index.html`, `js/chat.js`, `docs/wins-by-office.json` and the current
  `index.html`. Invent no numbers, clients or claims. Never show per-deal or per-region money values; counts are fine.

## The story: chapters, in this order
0. **Preloader** (first visit per session only, at most 1.8 s, skippable on click or key, skipped entirely with
   `prefers-reduced-motion`): gold particles converge into an "MH" monogram while a counter runs 0 → 660.
1. **Hero, "Architecture, made visible."**
   - Full-screen WebGL: 40–60k gold particles (desktop) forming an **isometric three-layer platform stack**, the same
     motif as the portfolio cover (`assets/portfolio/01-cover.webp`). Glowing data packets run up and down vertical
     connectors.
   - Mouse parallax tilt and soft bloom.
   - As the user scrolls, the layers separate into an **exploded view**, and thin labels draw in: "Experience &
     channels", "Intelligence & agents", "Data & integration".
   - Huge split-letter name reveal "MOHAMAD HAZEEM".
   - Role line: "Pre-Sales & Solution Architecture Lead · Innovation & Adoption Manager · Riyadh".
   - Two CTAs: "Explore the architectures" (scrolls to chapter 5) and "Ask my AI twin".
2. **The numbers** (pinned): five kinetic, odometer-style counters with a gold gradient, revealed one by one:
   - 660+ won opportunities;
   - 430M+ SAR won (small "USD 115M+" below);
   - 190+ customers;
   - 14 certifications;
   - a team of 5.
   Optional but ideal: the hero particles re-form into each numeral as it appears.
3. **Where I've won:** a dark, dot-matrix map of the Arabian Peninsula and the Gulf.
   - Draw it from real geography: world-atlas 110m topojson from jsDelivr, projected with d3-geo, rasterised into
     gold dots.
   - Pulsing nodes at Riyadh (364), Jeddah (197), Doha (80), Manama (11) and Kuwait City (1), with animated arcs
     drawn from Riyadh as the section enters.
   - Hover or tap a node to see the count.
   - Caption: "Won opportunities by delivering office" plus a small "other offices: 15" note.
   - Data: `docs/wins-by-office.json`.
4. **How I win: the pre-sales engine** (pinned horizontal scroll): 8 stages.
   - The stages: RFP & discovery → Qualification & win themes → Solution architecture → Effort, licensing & commercial
     model → Technical proposal → Financial proposal → Demo, PoC & orals → Award & handover.
   - A gold path draws as you scroll. Each stage has a small line icon and one sentence.
   - Human gates light up at the right stages: Bid/no-bid at 2, Architecture review at 3, Pricing approval at 4,
     Final read at 6.
   - "AI copilots" chips sit under the stages they help.
   - Source: `portfolio/architecture/slides/02-pre-sales.html`.
5. **Architecture, made visible: the gallery.**
   - The 13 portfolio slides (`assets/portfolio/NN-*.webp`, 2400×1350, plus `-thumb.webp` at 960×540) shown in a
     cinematic **3D curved carousel** with depth, perspective, reflection on the floor and drag/scroll/arrow-key
     navigation.
   - Each card has a title, kicker and a short caption.
   - Click opens a **full-screen lightbox** with zoom/pan, prev/next and Esc.
   - Button: "Download the portfolio (PDF)".
   - The slides already say "illustrative"; do not add customer names to them.
6. **Selected wins:** the existing client logo wall, restyled as a premium, slowly drifting, magnetic-hover wall.
   - Plus a "Selected wins" list, names and platforms only, from the CV/LinkedIn: National Bank of Bahrain managed
     services; Bank Albilad chatbot & conversational IVR; Ministry of Culture 16 platforms & CRM; PIF Automation Factory
     on Liferay DXP; NUPCO sourcing portal; AFC Asian Cup 2027 ERP; Dynamics 365 ERP for NEMA, Saudi Council of
     Engineers, Riyadh Chamber, Saudi Football Federation and Al Nassr.
   - No values.
7. **Innovation & Adoption:** team of five; the Product Factory gates G1–G4 (idea → build → launch → lifecycle); a
   mosaic of 20+ accelerators and AI agents (names from the current site or CV); the "innovation lab" ideas
   (agent-to-agent business, agent control tower, measuring AI by outcome).
8. **Platforms & expertise:** Dynamics 365 (CRM and ERP), Power Platform, Microsoft 365 Copilot & Copilot Studio,
   Azure OpenAI & AI Foundry, Microsoft Fabric, Liferay DXP, IBM webMethods.
   - Elegant monogram or line-icon tiles in gold; no fake logos.
9. **Certifications:** 14 certifications as glass badges with a gentle holographic sheen; list as in the CV.
10. **Ask my AI twin:** a big inline section with an elegant console-style chat (suggested questions as chips), wired
    to the existing `chat.js` logic. The floating launcher stays as well.
11. **Contact / closing:** particles converge into the MH monogram.
    - "Let's build what's next."
    - Email `mhamadhazeem2001@gmail.com`, LinkedIn, Download CV, Download portfolio.
    - Footer.

## Craft bar
- Strict 12-column grid, a type scale with at most four sizes per screen, generous negative space, and one focal point
  per screen.
- Subtle film grain, a custom cursor (dot + ring, magnetic on CTAs, hidden on touch), smooth scroll (Lenis) and
  ScrollTrigger choreography.
- Section transitions that feel like one continuous film: the particle world persists across chapters and changes
  state, as the current site's `webgl.js` already does.
- Motion: ease-out-expo or custom cubic curves, no bounce; nothing moves without a reason.
- Copy: short, confident, specific, in British English, written as the person ("I win…").

## Performance and quality, all required
- 60 fps on an Apple Silicon laptop at 1440p.
- Adaptive DPR (cap 1.75) and particle count by device; desktop bloom only.
- **Pause the render loop when the tab is hidden or the canvas is off-screen.**
- Mobile (390×844):
  - lighter scene (≤ 12k particles, no bloom);
  - every chapter usable, with no horizontal-scroll traps;
  - the gallery becomes a swipeable stack.
- `prefers-reduced-motion`: no scroll-jacking or pinning, static poster frames, instant counters.
- Accessibility: semantic landmarks, alt text, keyboard support for the gallery and lightbox, visible focus, AA
  contrast.
- **0 console errors**; works without the chat worker (graceful message).
- First meaningful paint fast: lazy-load gallery images and non-hero scripts. Total page weight excluding gallery
  images: about 1.5 MB or less.
- SEO and meta:
  - title "Mohamad Hazeem: Pre-Sales & Solution Architecture · Innovation & Adoption";
  - description led by pre-sales and the 660+ / 430M+ SAR record;
  - OG/Twitter tags;
  - regenerate `assets/og.png` (1200×630) from the new hero with headless Chromium via Playwright;
  - keep `?v=` cache busting.
- Update `README.md` (how it works, how to edit content).

## Verify before you report
Use the Playwright MCP headless browser against http://localhost:8765.
1. Screenshot every chapter at 1440×900 and 1920×1080, and on a phone at 390×844. Save the screenshots to
   `.agent-logs/v2-shots/`, and look at each one.
2. Fix anything clipped, overlapping, empty, misaligned or illegible.
3. Check the console (0 errors), the reduced-motion mode, keyboard use of the gallery, and the lightbox.
4. Score yourself honestly, 0–10, on Awwwards criteria (design, usability, creativity, content) and per chapter.
   Anything under 8.5: improve it before you report.

## Report (≤ 20 lines)
What you built per chapter, the libraries used, performance measures taken, the screenshot paths, and your honest
scores.
