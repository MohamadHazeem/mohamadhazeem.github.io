# Fix round 2, lane B: chapters, typography and craft

Read `docs/SITE-V2-REVIEW-2.md`: an independent review scored the site 6.5 by its lowest-criterion rule, about 7.8 on
average. The target is 8.5+ on every chapter. Lane A is fixing the WebGL world, preloader and map in parallel.

## Files you own
`index.html`, `css/style.css`, `js/app.js`, `js/gallery.js`, `js/chat.js`, `README.md`, `assets/logos/*`, plus new
art under `assets/art/`. **Do not edit** `js/webgl.js`, `js/intro.js`, `js/map.js` or `js/world-masks.js`. Keep these
placeholder elements (you may restyle their size or position): `#home .model`, `#impact .number-art`,
`#architecture .carousel`, `#contact .monogram`, `#layers`, `#offices .cities`.

## Facts
Use only facts from `cv/index.html`, `js/chat.js`, `docs/wins-by-office.json` and
`portfolio/architecture/slides/*.html`. Invent nothing; show no per-deal money values. Claims stay true: he
*contributed to* 660+ won opportunities.

## Do all of this (review section numbers in brackets)
1. **Visible craft bugs first:**
   - [02] `.metric.lit` glow clipped into a rectangle: move it to `filter: drop-shadow` on `strong` (or pad the span).
   - [04] engine pin text cut mid-word by the lane-label column: a 120 px gradient mask on the track's left edge, so
     labels float over a fade.
   - [09] certificate watermark under the subtitle: icon top-right at 24 px, opacity 0.18, `padding-right: 56px`.
   - [10] about 330 px of empty space in the left column and a 110 px gap above the chips: fix both (point 9 below).
2. **Headings: break the formula.** Keep the serif-italic accent only for the hero kicker, "How I *win.*" and "Let's
   build what's *next.*". Rewrite the other chapter headings as confident, true statements, for example:
   - 02 "660+ wins, one method.";
   - 03 "364 in Riyadh alone.";
   - 05 "13 reference architectures.";
   - 06 "Trusted by 190+ customers.";
   - 07 "15 products. One factory.";
   - 08 "Built on Microsoft. Proven in the field.";
   - 09 "Certified, 14 times.";
   - 10 "Ask my AI twin.".
   Sans only, with a gold accent colour on one word if you need contrast.
3. **Hero [01]:**
   - Proof strip: numerals 20–22 px Clash in gold, labels 14 px, 32 px gaps, a hairline rule above.
   - Raise the name block about 40 px at 1920 so it groups optically with the stack's centre.
   - Hide "FIG. 01 / Solution stack" below 1440 px wide, and fade both it and "Scroll to explore" after the first
     scroll.
4. **Numbers [02]:** the particle numeral (lane A) is the single focal point. Render the list as a quiet index
   (numerals about 36 px, white-gold at 80 %, no competing glow; the active row gets a thin gold bar). On phone, cap
   `.number-art` at 28svh, or place it behind the list at 0.35 opacity, so the list stays above the fold.
5. **Engine [04]:**
   - "Proposal QA" is one copilot spanning stages 05–06, as in `portfolio/architecture/slides/02-pre-sales.html`
     (render one chip spanning both, not a duplicate).
   - End the pin on an overview frame: all 8 stages scaled to fit, the gates lane glowing, and one line "4 human gates
     · AI at every stage".
6. **Gallery [05]:**
   - Phone lightbox: open fitted to height and pan horizontally (or rotate 90° with a "turn your phone" prompt), never
     30 % of the screen.
   - Desktop side cards at 0.45 opacity with a 2 px blur.
   - The carousel uses the 960 px `-thumb.webp`; the 2400 px image loads only in the lightbox.
7. **Wins [06]:**
   - Normalise the logos' optical size by a per-logo scale (target equal ink area; STC Bank and QNB smaller, Saudia,
     Effat and Modon larger).
   - Remove or label any logo that reads as a placeholder (the hex mark at the far left: check its `alt`).
   - Convert the heavy PNG logos (`effat.png` about 170 KB, `alnassr.png` about 143 KB, etc.) to WebP or SVG under
     25 KB each, and update the references.
   - Give each win row a quiet platform tag column (from the facts only).
8. **Innovation [07]:**
   - A strict 12-column bento: 4 hero tiles × 3 columns of equal width, then small tiles of equal width in clean rows.
   - Bring back a three-item "Lab" strip labelled as ideas: agent-to-agent business, Agent Control Tower governance
     question, measuring AI by outcome.
   - The G1–G4 token travels G1 → G4 on scroll and lights each gate as it passes.
9. **Platforms [08]:**
   - Every tile gets a small gold isometric line drawing in the same language as the 07 hero tiles (inline SVG or
     `assets/art/*.svg`).
   - Rename to "Azure OpenAI & AI Foundry".
   - Staggered reveal (60 ms, translateY 24 px → 0, expo), and the line-draw plays once on reveal.
10. **Certifications [09]:**
    - Sheen tied to the pointer (conic-gradient angle from pointer x/y) and to scroll on touch.
    - Phone: compact rows per issuer (title + code on one line, about 52 px rows) or a horizontal snap row per issuer;
      total height ≤ 700 px.
11. **AI twin [10]:**
    - Left column "What it knows": four fact chips (660+ won opportunities, Dynamics 365 · Power Platform · Azure AI,
      team of five, the pre-sales engine) and a small "Runs on Cloudflare Workers" note.
    - The chips sit directly under the log, with no dead gap.
12. **Contact [11]:**
    - A closing proof line above the email: "660+ won opportunities · 190+ customers · Riyadh".
    - On phone, place `.monogram` behind the heading at opacity 0.25 (lane A renders into it).
13. **Weight:** total transfer at 1920 (excluding gallery full-size images) ≤ 1.5 MB.

## Rules
- Do not commit. Start no servers or Docker containers, open no LibreOffice, spawn no subagents, and never read `.env*`.
- Verify at **http://localhost:8767** with your Playwright browser:
  - every chapter at 1440×900, 1920×1080 and 390×844 (touch);
  - lightbox on phone, hover states, chat chips;
  - reduced motion.
  - Save screenshots to `.agent-logs/shots-b3/`, look at each one, and fix what you see. 0 console errors.
- Report in at most 15 lines: changes per chapter, transfer size, screenshot paths, honest scores.
