# Fix round 1: Solution Architecture Portfolio

Same rules as `BRIEF.md` (work only in `portfolio/architecture/`, no subagents or background tasks, never read
`.env`, no Docker, no LibreOffice). Re-render everything with the same pipeline you used (Playwright Chromium) into
`out/` (PDF + 13 PNGs at 3840×2160) and keep `build.sh` working. Then check every slide visually yourself again.

## The owner's own findings (main session, must all be done)
1. The chip "Reference architecture · illustrative" belongs only on slides 3–10. On slides 2, 11 and 12 replace it
   with "Method · illustrative"; on 1 and 13 no chip.
2. Cover (01): the role line repeats the subtitle. Subtitle → "Solution Architecture Portfolio". Role line →
   "Pre-Sales & Solution Architecture Lead · Innovation & Adoption Manager · Riyadh".
3. Agentic AI (05): it reads as a linear stack (knowledge → models → tools), which an architect will call naive.
   Redraw as a hub: the **agent orchestration** layer (Copilot Studio agents, Azure AI Foundry agents) in the centre;
   it calls **Knowledge** (Azure AI Search, Fabric OneLake) and **Models** (Azure OpenAI, small evaluation models) on
   the left/right, and acts only through the **Tool gateway (MCP)** (Entra sign-in, approvals, rate limits, audit
   log) down to the systems of record. Keep the numbered steps 1–6 along the request → approved action path, and
   the governance band. Make this the most impressive diagram in the deck (depth, glow on the main path).
4. Depth and "wow": slides 3, 4, 7 and 10 are uniform card grids. For each, give the main path visual priority
   (a soft gold glow or gradient line through the primary flow, slightly larger primary cards, secondary cards
   quieter), and use the isometric/3D layered motif from the cover at least once more (e.g. slide 10's zero-trust
   layers as stacked isometric plates, or slide 4's modules over an integration plane). Keep every text ≥ 20 px and
   nothing overlapping.
5. Footer: put the role "Pre-Sales & Solution Architecture" in the footer text after the name on every slide:
   "Mohamad Hazeem · Pre-Sales & Solution Architecture Portfolio".

## Independent reviewer's findings
See `.agent-logs/arch-review.md` (if present): apply every concrete fix it lists for any slide scored below 8.5,
unless it conflicts with the owner's findings above (the owner's findings win).

## Report (≤ 15 lines)
What changed per slide, re-render status, your honest new 0–10 per slide.

## Priorities (main session, after reading the review)
- Fix every credibility error the reviewer lists first (04, 05, 07, 08 above all), then the order/icon items, then
  visual impact. Use current product names: "Microsoft Foundry" (was Azure AI Foundry), "Power Platform admin center"
  (not LCS), Defender XDR, Security Copilot icon for the AI SOC agent where an icon exists locally.
- One signature visual per slide: no two inner slides may share the same plain row-of-cards layout. Use, across the
  deck: isometric stacked plates (as on the cover), a hub-and-spoke, a highlighted gold path with numbered steps along
  the real flow (not row labels), a spine with gate diamonds, a rising build-up, a gradient scale with a pin.
- Phone legibility: labels that carry meaning at least 24 px; fewer words; titles keep their size.
- Fix deck-wide items once: footer double space, chip wording (process slides 02, 11, 12 say "Method · illustrative"),
  real icons wherever a Microsoft product is named, vertical centring in tall cards.
- Target: every slide 8.5+ on the reviewer's absolute scale. A second independent review will follow.
