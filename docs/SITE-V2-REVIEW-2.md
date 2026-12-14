# Site v2: independent design review, round 2 (branch `site-v2`, 14 Dec 2026)
Reviewer: Claude Opus 5.5, read-only. Method: `v2-shots/` predates the round-2 merge (14:17–14:22 vs commit 14:44), so I judged the 28 post-merge shots in `.agent-logs/v2r2-shots/` plus my own headless Chromium pass against :8765 (1920×1080, 390×844 touch, reduced motion, lightbox, keyboard, console, transfer size; captures in the session scratchpad, not in the repo), and read the code. Same absolute scale as before: 10 = Awwwards SOTD (Lusion, Active Theory, Igloo, Locomotive builds), 8 = very good studio work.

## Verdict
A real step up. The hero now wins the 5-second test (name, both roles, 660+ / 430M+ / 190+ above the fold) and the second half has art and structure instead of pill walls. **Overall: 6.5 by the lowest-criterion rule, about 7.8 on average.** What still stops it from being SOTD: four craft bugs you can see (glow box, mid-word clip, watermark collisions, empty twin column), the same heading formula in every chapter, and motion that lives in the hero but is mostly decoration later on.

## Scores (VI visual impact · CR craft · TY type · MO motion · ST story · CD credibility · LG legibility · PH phone)
| Ch | VI | CR | TY | MO | ST | CD | LG | PH | **Min** |
|---|---|---|---|---|---|---|---|---|---|
| 00 Preloader | 7 | 7.5 | 7.5 | 7 | 7.5 | 8 | 8 | 7.5 | **7** |
| 01 Hero | 9 | 8.5 | 8.5 | 8 | 8.5 | 8.5 | 8.5 | 8.5 | **8** |
| 02 Numbers | 8 | 6.5 | 8 | 8 | 8.5 | 8.5 | 8.5 | 7.5 | **6.5** |
| 03 Map | 8 | 7.5 | 8 | 7.5 | 8.5 | 8 | 8 | 7.5 | **7.5** |
| 04 Engine | 7.5 | 6.5 | 8 | 7.5 | 8.5 | 8.5 | 8 | 8 | **6.5** |
| 05 Gallery | 8.5 | 8 | 8 | 8 | 8 | 8.5 | 7.5 | 7.5 | **7.5** |
| 06 Wins | 7.5 | 7.5 | 8 | 7 | 8 | 8.5 | 7.5 | 7.5 | **7** |
| 07 Innovation | 8 | 7 | 8 | 7 | 8 | 8.5 | 7.5 | 7.5 | **7** |
| 08 Platforms | 7.5 | 8 | 8 | 6.5 | 8 | 8.5 | 8.5 | 7.5 | **6.5** |
| 09 Certifications | 7.5 | 7 | 8 | 7 | 8 | 8.5 | 7.5 | 6.5 | **6.5** |
| 10 AI twin | 7 | 7.5 | 8 | 6.5 | 7.5 | 7.5 | 8.5 | 8 | **6.5** |
| 11 Contact | 8 | 8 | 8.5 | 7 | 8 | 8 | 8.5 | 8 | **7** |
| Phone (390) | 8.5 hero | 7 | 8 | 7 | 8 | 8 | 7.5 | — | **6.5** (certs, lightbox) |

## Fixes per chapter (3 most valuable each)
**00 Preloader** · 1. The MH still reads as a grainy stencil fill, not particles converging. Animate the points from random positions to the `#mark` path over 0.9 s (ease-out-expo), then hold. 2. Make the hand-off visible: on `introend`, tween the monogram's points into the hero stack positions (about 600 ms) rather than fading the overlay. 3. Count to `660+` and add the `+` at the end; ending on "660 / 660" reads like a progress bar, not a record.

**01 Hero** · 1. The proof strip is too quiet for the most important line on the site: numerals 20–22 px Clash in gold, labels 14 px, 32 px gaps, and give it a hairline rule above. 2. Raise the name block about 40 px at 1920, so name, roles, CTAs and proof sit in one optical group with the stack's centre. 3. "FIG. 01 / SOLUTION STACK" and "SCROLL TO EXPLORE" compete at the bottom: drop FIG. 01 below 1440 px wide, and fade both out after the first scroll.

**02 Numbers** · 1. **Bug:** the active row's glow is clipped into a visible dark rectangle (`.metric.lit strong` text-shadow inside `strong>span{overflow:hidden}`, `css/style.css:113-115`; clearest at 1920 on "660"). Move the glow to `filter:drop-shadow(0 0 18px #f4b44966)` on `strong`, or pad the span 0.3em and cancel it with a negative margin.
2. One focal point (round-1 item, still open): the particle numeral on the left duplicates the active row. Keep the particle numeral and render the list as a quiet index (36 px numerals), or the reverse. 3. Phone: the particle numeral pushes the list below the fold. Cap it at 28svh, or place it behind the list at 0.35 opacity.

**03 Map** · 1. Label all five pins permanently with small count tags (12 px, offset away from the arcs). Hover-only data hides Doha 80 and Jeddah 197 from anyone who doesn't hover. 2. Link the list and the map: hovering a city row pulses its pin and brightens its arc (and the reverse). 3. Show the far shore (Iran, Iraq, Jordan) at about 0.18 alpha, not barely visible; at the moment the Gulf still reads as dark land.

**04 Engine** · 1. **Bug:** while pinned, the stage text is cut hard mid-word by the opaque lane-label column ("n architecture", "ure drafts"). Use a 120 px gradient mask on the track's left edge, or let the label column float over a fade. 2. The copilot lane repeats "Proposal QA" at stages 05 and 06. Make 06 "Pricing checks" or similar, but only if it is true to `portfolio/architecture/slides/02-pre-sales.html`. 3. Finish the pin on an overview frame: all 8 stages scale to fit, the gates lane glows, and one line reads "4 human gates · AI at every stage".

**05 Gallery** · 1. Phone lightbox: the slide fills only 30 % of the screen, with about 500 px of black above and below. Open it at `scale` = viewport height / slide height and pan horizontally, or rotate the slide 90° with a "turn your phone" prompt.
2. Desktop: the side cards are bright enough to compete. Drop them to 0.45 opacity with a slight blur (2 px) so the centre card is the one focal point. 3. The first full-size slide (`01-cover.webp`, 191 KB) loads on page load. Use the 960 px thumb for the carousel and the 2400 px image only in the lightbox.

**06 Selected wins** · 1. The constellation lines run through the list and its text (see 1440-06). Mask the particle lines under the text columns (radial or column mask) or cap the line alpha at 0.15 there. 2. Normalise the logo optical sizes: STC Bank and QNB are about twice the visual weight of Saudia, Effat and Modon. Set a target ink area per logo, not a common height. The unlabelled hex logo on the far left reads as a placeholder. 3. Give each list row a quiet platform tag column (Liferay, D365, AI) so the eye can scan it as a table.

**07 Innovation** · 1. Hero tile widths are uneven (557 / 415 / 415 / 273 px at 1440; SOC Agent is visibly narrower) and row 2 is ragged. Use a strict 12-column bento: 4 hero tiles × 3 columns, then 6 + 5 small tiles of equal width. 2. The brief's "innovation lab ideas" (agent-to-agent business, agent control tower, measuring AI by outcome) are missing. Add a three-item "Lab" strip, labelled as ideas. 3. The G1–G4 line has one glowing dot parked between G3 and G4. Make it travel G1→G4 on scroll and light each gate as it passes, so the factory reads as a process.

**08 Platforms** · 1. Six tiles carry small Lucide-style icons and one carries isometric art. Give every tile a small isometric line drawing in the same language as 07 (it is the site's visual signature). 2. Name the tile "Azure OpenAI & AI Foundry" (brief) and add the matching proof. 3. Motion: tiles appear statically. Stagger them in (60 ms, translateY 24 px → 0, expo), and let the hover line-draw (`style.css:256`) also play once on reveal.

**09 Certifications** · 1. **Bug (phone, and tight at 1440):** the watermark medal sits under the subtitle text ("Functional Consultant" over the icon). Pin the icon top-right at 24 px, opacity 0.18, and keep text clear with `padding-right:56px`. 2. On phone, 14 cards still take about 1,250 px. Use a compact list per issuer (title + code on one line, 52 px rows) or a horizontal snap row per issuer. 3. Tie the sheen to the pointer or scroll position (a conic-gradient angle from pointer x). It looks static in every capture, and SOTD juries look for that interaction.

**10 AI twin** · 1. The left column is empty below one paragraph (about 330 px of dead space at 1440). Add "What it knows": 4 fact chips (660+ won, platforms, team of 5, how I win) and a "Runs on Cloudflare Workers" note. 2. Close the 110 px gap between the last answer and the chips: anchor the chips directly under the log, or let the log fill the space. 3. It still cannot be verified live off production (`chat.js:9` whitelists only production and :4173). Test once on `mohamadhazeem.github.io` before launch.

**11 Contact** · 1. The MH particles still look like a noisy fill with soft edges. Sample more points along the path edges (edge-weighted sampling) so the letterforms are crisp, and add slow breathing (±2 % scale, 6 s). 2. On phone the monogram sits below the CTAs and takes 400 px. Move it behind the heading at 0.25 opacity. 3. Add a single closing proof line above the email ("660+ wins · 190+ customers · Riyadh"), so the last screen restates the record.

## 1. Overall direction: from "very good" to "jaw-dropping"
- **Break the heading formula.** 10 of 11 chapters use "Sans words *serif word.*". Keep the serif accent for 3 moments (hero kicker, "How I *win.*", "what's *next.*") and write the others as statements: "660+ times, I won.", "364 in Riyadh alone.", "15 products. One factory."
- **Motion with meaning after chapter 03.** The particle world now changes state (numeral, path, floor, constellation, monogram). The next step is to let it *carry* content: the constellation should connect the actual logos, and the factory dot should move tiles through G1–G4. Then the second half feels directed, not decorated.
- **Fix the four visible craft bugs first** (02 glow box, 04 mid-word clip, 09 watermark collision, 10 empty column): a jury sees these within seconds, and they decide the craft score.
- **One signature art style end to end:** the isometric line art from 07 should run through 08 and 09 too.

## 2. Bugs
1. `.metric.lit` glow clipped into a rectangle (02). 2. Engine pin clips text mid-word at the lane-label column (04).
3. Cert watermark under text (09, phone). 4. Duplicate copilot "Proposal QA" at stages 05 and 06 (04).
5. The render loop still runs while idle: throttled to 30 fps (`webgl.js:424-425`), not stopped. Acceptable, but it is not the brief's "pause when off-screen".
6. Weight: about 1.8 MB transferred at 1920 (about 1.6 MB without the gallery), above the brief's ~1.5 MB. Main items: `effat.png` 170 KB and `alnassr.png` 143 KB (convert to WebP or SVG, aim under 25 KB each), `countries-50m.json` about 200 KB (pre-clip to the region and ship it locally at about 20 KB), and the full-size cover slide on load.
7. Phone run: one `net::ERR_CONNECTION_RESET` on a resource (not identified; likely a CDN hiccup). Desktop and reduced motion: 0 console errors.
8. Facts: all checked against `cv/index.html`, `chat.js` and `wins-by-office.json`: office counts 364/197/80/11/1/15; certifications 14 (MS 10 with Catalyst, Liferay 2, IBM 1, Anthropic 1); D365 6 / Power Platform 2 / Azure 1; Saudi Electronic University, Council of Representatives, Marketplace listing and the products are all in the CV. The "20+" claim no longer appears (15 products + 2 lab + 3 toolkit shown separately), which is correct.
9. Verified fixed: End key no longer hijacked (the page reached the bottom), no horizontal overflow at 390, cursor ring gone from (0,0), og.png 259 KB, `map.js` URL uses `import.meta.url`, reduced motion shows the engine as a static 2×4 grid.

## 3. Confidentiality
Pass. No per-deal or per-region money anywhere: map and list are counts only; slide 01 shows the 430M+ SAR total only; chat facts are totals. (`chat.js` still ships the mobile number client-side, a known and deliberate choice.)

## Round-1 items still open
- 02.3 duplicate focal numeral · 03.2 far shore too faint (partial) · 07.3 factory animation (partial: one static dot)
- 08.3 hover draw exists, but there is no reveal motion · 09.3 phone length (partial) · 11.1 MH still a texture (partial)
- 00.3 hand-off (`introend` fires; I did not capture a visible hand-off) · bug 6 render loop (partial: 30 fps idle)
- Direction: serif-italic heading formula unchanged (10 of 11) Everything else from round 1 is fixed: proof strip, roles, labels on load, tabular odometer, inactive rows, 50m map, tooltips, word spacing, gate diamonds and lanes, pinch zoom and hint, lightbox margin, the gallery title, logo wall, grouped wins with sectors, innovation mosaic and split, merged D365 tile with proof, glass badges grouped by issuer, the twin greeting and pre-played Q&A, the cursor, the copy button, og.png.
