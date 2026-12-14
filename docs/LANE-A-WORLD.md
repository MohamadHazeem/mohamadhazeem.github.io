# Fix round 1, lane A: the particle world (WebGL, preloader, map)

Context: `docs/SITE-V2-BRIEF.md` (the original brief) and `docs/SITE-V2-REVIEW-1.md`, an independent review that scored
the site about 6/10 by its lowest-criterion rule. The goal is about 9/10 on every chapter (Awwwards SOTD bar). Another
builder (lane B) is fixing the HTML/CSS chapters at the same time in another worktree.

## Files you own (edit only these; you may add new `js/world-*.js` modules)
`js/webgl.js`, `js/intro.js`, `js/map.js`. **Do not edit** `index.html`, `css/style.css`, `js/app.js`,
`js/gallery.js` or `js/chat.js`. If you need a DOM hook, add classes or attributes from JS at runtime, or read the
existing ids. Lane B keeps these placeholders in the layout with stable sizes; you draw into them:
- `#home .model`: the hero stack;
- `#impact .number-art`: the particle numeral;
- `#architecture .carousel`: the particle floor under it;
- `#contact .monogram`: an empty box that the particles converge into;
- `#layers`: the DOM labels for the exploded view, which you may toggle with classes.

## Do all of this
1. **Preloader** (`intro.js`):
   - Sample the particles from the brand mark path (the `#mark` symbol's path `d`, viewBox 0 0 68 36, drawn with
     `Path2D` at about 240 px), not Arial.
   - Set the counter label from JS to `0 / 660 won opportunities`.
   - End with a hand-off: the monogram particles fly into the hero stack, or cross-fade into it, never a hard hide.
2. **Hero:** about 1.2 s after load, auto-draw the exploded view and its labels (`#layers`), then settle. Scroll still
   drives it, and the layer toggle still works.
3. **One continuous world:** give the chapters particle states so the canvas keeps telling the story:
   - stack → **02** numeral (the single focal point of chapter 02: make it crisp, readable and large; cycle 660 → 430M
     → 190 in sync with the active row if feasible);
   - → **04** a faint flowing path behind the engine track;
   - → **05** a glowing particle floor or reflection under the carousel;
   - → **06/07** a slow constellation drift;
   - → **11** particles converge into the MH mark (from the `#mark` path) at `.monogram`, with a slow breathing drift.
   - Transitions follow scroll smoothly; nothing jumps.
4. **Render loop:** the fixed canvas is always "visible", so pause or idle at about 30 fps whenever the particle state is
   static (text chapters), and stop on a hidden tab. Keep 60 fps during transitions. Keep the adaptive DPR and mobile
   particle limits (≤ 12k particles, no bloom on phones).
5. **Map** (`map.js`):
   - Real geography: use world-atlas `countries-50m` (jsDelivr) at least for Kuwait, Qatar and Bahrain, so no pin
     floats in the sea; if Bahrain is still missing, add a small hand-placed dot cluster.
   - Draw the neighbours (Iraq, Iran, Jordan, UAE, Oman, Yemen) as dots at about 0.12 alpha, so the Gulf reads as
     water.
   - Pin radius ∝ √won.
   - Offset tooltips so they never sit on arcs.
   - Fetch the data with `new URL('../docs/wins-by-office.json', import.meta.url)` (or the equivalent for a classic
     script).
   - Keep the city list in sync with the data.
6. **`prefers-reduced-motion`:** static poster states, with no flying particles.

## Rules
- Do not commit. Start no servers or Docker containers, open no LibreOffice, spawn no subagents, and never read `.env*`.
- Verify with your Playwright browser at **http://localhost:8766** (this worktree):
  - 1440×900, 1920×1080 and 390×844;
  - the preloader, hero at 0 s and 2 s, chapters 02, 03, 05 and 11;
  - reduced motion.
  - Save screenshots to `.agent-logs/shots-a/`, look at each one, and fix what you see. 0 console errors.
- Report in at most 15 lines: what changed, fps measured, screenshot paths, your honest score per chapter you own.
