# Site v2: independent design review (branch `site-v2`, 14 Dec 2026)
Reviewer: Claude Opus 5.5, read-only. Method: all 55 screenshots in `.agent-logs/v2-shots/` at full size (no live browser),
plus `index.html`, `css/style.css`, `js/*.js` and the 13 portfolio slides. The bar is absolute: Awwwards SOTD (Lusion,
Active Theory, Igloo, Locomotive builds). A score of 10 means SOTD level; 8 means very good studio work.

## Verdict in one line
The hero is SOTD-grade, and so is the gallery on desktop. From chapter 06 on, the site turns into a well-made résumé
of cards and pills, so the 60-second impression fades. **Overall about 6/10 by the lowest-criterion rule, about 7.5
on average.**

## Scores (VI visual impact · CR craft · TY typography · MO motion · ST story · CD credibility · LG legibility · PH phone)
| Ch | VI | CR | TY | MO | ST | CD | LG | PH | **Chapter = min** |
|---|---|---|---|---|---|---|---|---|---|
| 00 Preloader | 6 | 6 | 5 | 7 | 5 | 6 | 8 | 7 | **5** |
| 01 Hero | 9 | 8.5 | 8.5 | 8 | 7 | 7 | 9 | 8.5 | **7** |
| 02 Numbers | 7.5 | 6.5 | 8 | 8 | 8.5 | 8.5 | 6.5 | 8 | **6.5** |
| 03 Map | 7.5 | 6 | 8 | 7 | 8 | 7 | 8 | 7 | **6** |
| 04 Engine | 6.5 | 7.5 | 6.5 | 7.5 | 7 | 8 | 8 | 8 | **6.5** |
| 05 Gallery | 8.5 | 8 | 8 | 8 | 7.5 | 8.5 | 7 | 6 | **6** |
| 06 Wins | 5.5 | 7 | 7.5 | 6 | 7 | 8 | 8 | 6.5 | **5.5** |
| 07 Innovation | 5 | 7 | 7 | 5 | 6 | 6.5 | 8 | 6 | **5** |
| 08 Platforms | 5.5 | 7.5 | 6 | 6 | 6.5 | 6.5 | 8.5 | 7 | **5.5** |
| 09 Certifications | 5 | 7.5 | 8 | 5 | 6.5 | 7 | 8.5 | 5.5 | **5** |
| 10 AI twin | 6.5 | 7.5 | 8 | 6 | 6.5 | 5 | 8.5 | 7.5 | **5** |
| 11 Contact | 6.5 | 7 | 8.5 | 6 | 7 | 7 | 8.5 | 7 | **6** |
| Phone (390) | 8.5 hero | 7 | 7 | 7 | 7 | 7.5 | 8 | — | **6** (lightbox, certifications) |

## Fixes per chapter (the 3 most valuable each)
**00 Preloader** · 1. Sample the particles from the brand `#mark` SVG symbol (draw it with `Path2D` at 240 px) instead of `bold 240px Arial`. Today the preloader "MH" and the header mark are two different logos.
2. Label the counter: `0 / 660 won opportunities` (or `660+ won · 190+ customers`). As it stands, the first number a visitor sees means nothing.
3. End on a hand-off: the monogram's particles should fly into the hero stack (or the counter cross-fades into the hero proof strip) instead of a hard hide.

**01 Hero** · 1. Add a proof strip under the CTAs: `660+ won opportunities · 430M+ SAR · 190+ customers` (Satoshi 15–16 px, gold numerals, 24 px gaps). This is the only way to win the 5-second test; at the moment the record appears only after a scroll.
2. Make the second role visible: a gold `+` chip line, "Pre-Sales & Solution Architecture Lead", then "Innovation & Adoption Manager · team of 5". In the 2-line role the second job reads as a footnote.
3. Draw the layer labels in on the first idle second (by about 1.2 s, not only on scroll or toggle). The labelled exploded view (extra-exploded.jpg) is the best frame on the site, and most visitors will never see it.

**02 Numbers** · 1. Odometer bug: each reel is as wide as its widest digit, so it reads `1 90+` mid-roll (extra-odometer.jpg). Set `font-variant-numeric: tabular-nums` on the reels, or swap each reel back to plain text on `onComplete`.
2. Inactive rows go muddy brown (14 and 5 sit at about 45 % luminance). Keep inactive rows at 75 % or more white-gold and show "active" through scale and glow, not by dimming.
3. One focal point: the particle numeral on the left repeats the active row. Either drop the left numeral and let the hero particles re-form the numeral behind the list (as the brief says), or remove the big gradient numerals and keep the particle numeral as the hero.

**03 Map** · 1. Geography: Bahrain is missing from `countries-110m`, and Kuwait and Qatar are a few dots, so the Manama, Doha and Kuwait pins float in the sea. Use `countries-50m` for KW/QA/BH, or add a hand-placed dot cluster for Bahrain.
2. Show the far shore: draw Iraq, Iran and Jordan unmasked at about 0.12 alpha so the Gulf reads as water and the region as the Gulf, not an island.
3. Tooltip placement: "Riyadh · 364" sits on the arcs to Manama and Doha. Offset tooltips below or left of the pin. Also let the Riyadh pulse grow with the count (pin radius ∝ √won).

**04 Pre-sales engine** · 1. Typography bug, site-wide: Clash at −0.025/−0.04 em tracking collapses word spaces ("RFP&discovery", "HowIwin", "IBMwebMethods", "Dynamics365"). Add `word-spacing: .12em` to h1–h3 and set h3 tracking to −0.01 em.
2. Show the human gates as distinct objects, not as pills styled like the AI chips: solid gold diamonds *on the path* at stages 2, 3, 4 and 6 (the other nodes hollow), as in slide 02, which explains the engine better than this chapter does.
3. Put the gates and copilots on two lanes under the path (gates lane and copilots lane, as in slide 02) so the "human + AI" story reads in one glance at the end of the pin.

**05 Gallery** · 1. Phone lightbox: the slide is 390 px wide and unreadable, and `touch-action:none` on `.pan` blocks native pinch zoom. Add pinch zoom (two-pointer distance → `zoom()`) and a "rotate for full view" hint, or open in landscape fit.
2. The desktop lightbox slide touches the top edge of the viewport. Give `.pan` 40 px top padding and centre the slide in the free area.
3. "Architecture, made visible" appears 4 times (hero kicker, h2, slide 01 and caption). Rename the h2 to "13 reference architectures." and make the slide-01 caption useful.

**06 Selected wins** · 1. Turn the logo wall into the hero of the chapter: logos at 56–64 px height, normalised (one-colour warm white at 70 %, full colour or gold on hover), 2 rows drifting in opposite directions. The logos are about 40 px now, Saudia is tiny and QNB and Albilad are cut by the mask.
2. Group the list: "Dynamics 365 ERP" appears 5 times. Render it as one row ("Dynamics 365 ERP: NEMA · Saudi Council of Engineers · Riyadh Chamber · SFF · Al Nassr") and balance the columns (6/5 now).
3. Add a sector line per win (Banking, Government, Sport) and the count chip `660+ won · 190+ customers` so the chapter proves breadth.

**07 Innovation & adoption** · 1. Replace the 20 identical pills with a mosaic of tiles with icons in 3 sizes: 4 hero tiles (Contact Center Agent "Live on Marketplace", Agent Control Tower, Finance Agents, SOC Agent) with a product screen or line art, then smaller tiles.
2. Truth and clarity: separate the team's **products** (17) from the **pre-sales toolkit** (RFP analysis, proposal generation, meeting capture) and the **lab prototypes** (Agent Academy and FMCG Agent Network are "personal R&D prototypes" in `chat.js`). Today all of them count toward "20+".
3. Animate the G1–G4 factory: tiles travel along the gate line as you scroll and settle in their gate. The gates are decoration now.

**08 Platforms** · 1. Merge the two "Dynamics 365" cards into one wide card (CRM · ERP); that leaves 7 tiles. Use a 3+4 or bento layout instead of a uniform 4×2.
2. Add proof per tile from the facts: e.g. Liferay DXP → "Ministry of Culture · PIF", D365 ERP → "AFC Asian Cup 2027 · SFF", and the related certifications count.
3. Fix the collapsed word spaces (see 04.1) and give the hover a real state: the gold line icon draws itself (stroke-dashoffset, 0.6 s).

**09 Certifications** · 1. Deliver the brief: glass badges with a holographic sheen (a conic-gradient pass tied to the pointer or scroll). Today they are 14 flat list cards.
2. Group by issuer, with a count each: Microsoft 9, Liferay 2, IBM 1, Anthropic 1, Catalyst 1. Use an issuer monogram per group; no fake logos.
3. Phone: make the cards 2 columns, compact (title 14 px, code 12 px). The 14 stacked cards take about 1,300 px of scroll.

**10 AI twin** · 1. Never open on "offline". On the preview origin (`localhost:8765`, not whitelisted) the first bubble says "Live chat is offline here". Greet first, and fall back to saved answers silently; check production at `mohamadhazeem.github.io`.
2. Fill the empty log: show the first saved Q&A already played (typing animation on reveal), so the panel shows value without a click.
3. Align the left column to the panel top (it floats centred), and add 2 more chips: "What have you won?" and "Which platforms?".

**11 Contact** · 1. The MH monogram reads as a noisy stencil texture, not particles. Converge real particles into the header `#mark` path on enter (reuse the preloader system) and add a slow breathing drift.
2. A cursor-ring artefact sits at (0,0), as a partial circle at the bottom-left of 1440-11 and 390-11. Keep `#cursor` at `opacity:0` until the first `pointermove`.
3. Make the email the focal CTA: a gold underline drawn on hover and a copy-to-clipboard button. Align "Back to top" to the right grid edge (it ends about 90 px short at 1440).

## 1. Overall direction: from "very good" to "jaw-dropping"
- **One world, not 12 pages.** The particle world persists, but only as dust after chapter 02. Give every chapter a
  particle state: the stack becomes the numeral (02), then the Gulf dots (03), then the engine path (04), then a floor
  under the carousel (05), then the logo constellation (06), then the factory conveyor (07), then the MH monogram (11).
  That is the Lusion and Active Theory move, and the canvas is already fixed and global.
- **Front-load the proof.** A CIO decides in the hero. Put the 3 numbers in the hero, and make chapter 02 the
  cinematic payoff, not the first reveal.
- **Second half needs art, not cards.** Chapters 06–09 are all bordered rounded rectangles on #0b0b0d. Use the
  portfolio's isometric line-art language (already in the slides) for platforms, innovation and certifications, and
  vary layouts (bento, full-bleed marquee, horizontal pin).
- **Use what is strongest.** Slide 02 (engine), slide 11 (Product Factory) and slide 05 (agentic AI) are better
  storytelling than chapters 04, 07 and 08. Rebuild those chapters from the slides' structures.
- **Type rhythm:** fix the word spacing, and use Instrument Serif italic for one word only, not as a second h2 voice
  in every chapter (it repeats 11 times as "The *x.*"). Vary the headings ("660+ times, I won." and so on).

## 2. Bugs
1. Odometer reel width gap (`1 90+`): `app.js` `activate()` reels, no tabular figures.
2. Collapsed word spaces in Clash headings site-wide (`css/style.css:24-25`).
3. Map: Bahrain not in the 110m atlas, pins in water, neighbours masked out (`js/map.js`).
4. `map.js` fetches `'../docs/wins-by-office.json'`, which resolves against the page, not the module. It works only at
   the site root; use `new URL('../docs/wins-by-office.json', import.meta.url)`.
5. The gallery `keydown` handler takes ArrowLeft/Right, **Home and End** whenever the carousel is fully in view, even
   with focus elsewhere, so End no longer jumps to the page bottom (`gallery.js`). Limit it to focus within `.carousel`.
6. Render loop never pauses off-screen: `#world` is `position:fixed`, so the `IntersectionObserver` in `webgl.js:339`
   always reports visible, and the loop runs at 60 fps through the text-only chapters. Idle at about 30 fps or stop
   when no particle state changes (06–10). Pausing on a hidden tab works.
7. The preloader uses Arial, not the brand mark. The counter is unlabelled.
8. The cursor ring shows at (0,0) before the first mouse move.
9. Phone lightbox: no pinch zoom (`touch-action:none`), slide unreadable. Desktop lightbox has no top margin.
10. The AI twin is "offline" on the review origin, so it could not be verified live; confirm on production.
11. `assets/og.png` is 1.0 MB. Compress it to 300 KB or less (social crawlers time out on large OG images).
12. Facts: everything matches `cv/index.html`, `chat.js` and `wins-by-office.json` (668 is shown as 660+; offices
    364/197/80/11/1/15 are correct). The one stretch is item 7.2: lab prototypes and toolkit items are shown as part
    of the team's "20+ accelerators and AI agents".

## 3. Confidentiality
- Pass. No per-deal or per-region money values anywhere: the map, city list, wins list, slides (01 shows the total
  430M+ SAR only; 12 "Anatomy of an estimate" has no figures) and the chat facts (total only).
- Per-office figures are counts only, as allowed.
- Note: `chat.js` ships the personal mobile number in client-side JS (pre-existing and intentional per the CV; flagged
  only so it is a conscious choice).
