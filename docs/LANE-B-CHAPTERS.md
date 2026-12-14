# Fix round 1, lane B: chapters, typography and interactions

Context: `docs/SITE-V2-BRIEF.md` (the original brief) and `docs/SITE-V2-REVIEW-1.md`, an independent review that scored
the site about 6/10 by its lowest-criterion rule. The verdict: "from chapter 06 on, the site turns into a well-made
résumé of cards and pills". The goal is about 9/10 on every chapter (Awwwards SOTD bar). Another builder (lane A) is
rebuilding the WebGL world, preloader and map at the same time in another worktree.

## Files you own
`index.html`, `css/style.css`, `js/app.js`, `js/gallery.js`, `js/chat.js`, `README.md`, `assets/og.png`. **Do not
edit** `js/webgl.js`, `js/intro.js` or `js/map.js`.

Keep these placeholders in the layout with stable sizes, because lane A draws particles into them:
- `#home .model`;
- `#impact .number-art`: the particle numeral is the focal point of chapter 02;
- `#architecture .carousel`;
- `#contact .monogram`: remove any CSS texture from it and leave it an empty box of the same size;
- `#layers`.

## Facts
Use only facts from `cv/index.html`, `js/chat.js` and `docs/wins-by-office.json`. Invent no clients, numbers or
client-to-platform mappings. Show no per-deal or per-region money values.

## Do all of this (review section numbers in brackets)
1. **Hero [01]:**
   - Add a proof strip under the CTAs: `660+ won opportunities · 430M+ SAR · 190+ customers` (Satoshi 15–16 px, gold
     numerals).
   - Make both roles visible: "Pre-Sales & Solution Architecture Lead" and "Innovation & Adoption Manager · team of 5"
     as two distinct lines or chips.
2. **Typography, site-wide:**
   - Fix the collapsed word spaces in Clash headings ("HowIwin", "RFP&discovery"): `word-spacing: .12em` on h1–h3, and
     h3 tracking at −0.01 em.
   - Stop repeating "The *x.*": vary the headings, with Instrument Serif italic on one word only per heading.
3. **Numbers [02]:**
   - Odometer `1 90+` bug: tabular numerals, or swap to plain text on complete.
   - Inactive rows at 75 % brightness or more; mark the active row with glow or scale, not dimming.
   - The list supports the particle numeral; it does not compete with it.
4. **Engine [04]:**
   - Human gates as solid gold diamonds on the path at stages 2, 3, 4 and 6 (the other nodes hollow).
   - Two lanes under the path, "Human gates" and "AI copilots", as in `portfolio/architecture/slides/02-pre-sales.html`,
     so "human + AI" reads in one glance.
5. **Gallery [05]:**
   - Rename the h2 to "13 reference architectures." and give each slide a useful caption.
   - Phone lightbox: pinch zoom (two-pointer → zoom) plus a "rotate for the full view" hint.
   - Desktop lightbox: 40 px top padding, centred.
   - The keyboard handler is active only when focus is inside `.carousel`.
6. **Wins [06]:**
   - Make the logo wall the hero of the chapter: logos 56–64 px tall, normalised (one-colour warm white at about 70 %
     via CSS filter, full colour or gold on hover), two rows drifting in opposite directions, soft edge fades so no
     logo is cut harshly.
   - Group the list: one row "Dynamics 365 ERP: NEMA · Saudi Council of Engineers · Riyadh Chamber · Saudi Football
     Federation · Al Nassr". Add a sector tag per win (Banking, Government, Sport, Healthcare supply, Investment).
   - Add a count chip "660+ won · 190+ customers".
7. **Innovation [07]:**
   - Replace the uniform pills with a **bento mosaic** in three sizes: four hero tiles (Contact Center Agent "Listed on
     Microsoft Marketplace", Agent Control Tower, Finance Agents, SOC Agent), each with gold isometric line art in the
     portfolio's style, then smaller tiles.
   - Separate **Products** (the 15 accelerators/agents), **Lab prototypes** (Agent Academy, FMCG Agent Network) and the
     **pre-sales toolkit** (RFP analysis, proposal generation, meeting capture).
   - Animate G1→G4 as a gate spine with a glowing token travelling as you scroll.
8. **Platforms [08]:**
   - Bento layout (not a uniform 4×2), with one wide "Dynamics 365 · CRM & ERP" card.
   - One proof line per tile, only where the facts say it:
     - Liferay DXP → "Ministry of Culture · PIF Automation Factory";
     - Dynamics 365 → "AFC Asian Cup 2027 · NEMA · SFF · Al Nassr";
     - plus the related certification count (Dynamics 365: 6, Power Platform: 2, Azure: 1, Liferay: 2, IBM: 1).
   - Line icons draw themselves on hover (stroke-dashoffset, 0.6 s).
9. **Certifications [09]:**
   - Glass badges with a holographic sheen (a conic-gradient tied to the pointer or scroll), grouped by issuer with
     counts: Microsoft 10 (incl. Catalyst), Liferay 2, IBM 1, Anthropic 1, with an issuer monogram.
   - Phone: 2 compact columns.
10. **AI twin [10]:**
    - Never open with "offline": greet first, and fall back to saved answers silently.
    - Show the first saved Q&A already played, with a typing animation on reveal.
    - Add chips "What have you won?" and "Which platforms?" with saved answers built from the facts.
    - Align the left column to the panel top.
    - Keep the worker contract unchanged.
11. **Contact [11]:**
    - The email is the focal CTA: a gold underline drawn on hover and a copy-to-clipboard button.
    - "Back to top" on the right grid edge.
    - The custom cursor ring stays hidden until the first `pointermove` (bug: a ring shows at 0,0).
12. **Second half art direction:** chapters 06–09 must not read as bordered card grids. Use the portfolio's gold
    isometric line-art language, varied layouts (bento, full-bleed marquee) and depth. Keep the 12-column grid.
13. Compress `assets/og.png` to 300 KB or less (same image).

## Rules
- Do not commit. Start no servers or Docker containers, open no LibreOffice, spawn no subagents, and never read `.env*`.
- Verify with your Playwright browser at **http://localhost:8767** (this worktree):
  - every chapter at 1440×900, 1920×1080 and 390×844;
  - interactions (lightbox, pinch where possible, chat chips, hover states);
  - reduced motion.
  - Save screenshots to `.agent-logs/shots-b/`, look at each one, and fix what you see. 0 console errors.
- Report in at most 15 lines: what changed per chapter, screenshot paths, your honest score per chapter.
