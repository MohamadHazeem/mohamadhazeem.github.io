# Brief: Solution Architecture Portfolio (LinkedIn carousel + images)

You are building a premium, 13-slide **Solution Architecture Portfolio** for Mohamad Hazeem's personal LinkedIn
profile (Featured section, as a PDF "document" carousel) and as PNG images for LinkedIn project media.
Goal: someone opening his profile sees the most sophisticated, beautiful architecture work they have seen on LinkedIn.
He is a **Pre-Sales & Solution Architecture lead** (bids, RFP responses, proposals, effort estimation, licensing) and
**Innovation & Adoption Manager** (AI agents, products, Microsoft Marketplace) at a Microsoft partner in Saudi Arabia.

Rules for you: work only inside `portfolio/architecture/` of this repo. No subagents, forks or background tasks.
Never read `.env` files. Do not start Docker. Do not run LibreOffice/soffice.

## Look and feel (his personal brand, same as `cv/index.html` and the site's `css/style.css`)
- Canvas: **1920 × 1080 px** per slide (landscape), dark background `#0b0b0d`, cards `#121215`, hairlines
  `rgba(237,234,228,.10)`, ink `#edeae4`, body `#b9b4ab`, muted `#8f8b83`, gold accent `#d9a44a`
  (dim `rgba(217,164,74,.12)`, border `rgba(217,164,74,.45)`).
- Fonts (Fontshare + Google, as in `cv/index.html`): **Clash Display** 500/600 for titles, **Satoshi** 400/500/700 for
  text, **Instrument Serif** italic for one accent phrase per slide (gold).
- Each slide: small gold caps kicker with a short gold rule (e.g. `REFERENCE ARCHITECTURE · 04`), a title (≈56–64 px,
  Clash Display), a one-line subtitle, then the diagram filling the rest. Footer: `Mohamad Hazeem · Solution
  Architecture Portfolio` left, `mohamadhazeem.github.io` centre-right, `04 / 13` right, all ≥ 18 px.
- Diagrams: layered bands (Channels → Experience → Orchestration/Apps → Integration → Data/AI → Security &
  governance), glass-like cards with 1 px borders and 10–14 px radius, **real Microsoft product icons in colour**
  (see Icons), labelled in ≥ 20 px text, connectors as thin lines with gold "data packet" dots and small arrowheads,
  numbered flow steps (gold circles 1, 2, 3…) where a flow is shown, a subtle 40 px grid or faint gold particle glow in
  the background (CSS radial gradients; you may also use `../../cv/banner/linkedin-cover-gold.jpg` very dimmed on the
  cover only). Security/governance as a vertical side rail or bottom band. Leave breathing room: nothing touches,
  nothing overlaps, alignment on an 8 px grid.
- Legibility: every text ≥ 20 px on the 1920 canvas (LinkedIn shows these small on phones); titles ≥ 56 px;
  ≤ 4 text sizes per slide; max ~45 words of running text per slide besides labels.
- Mark every diagram slide with a small chip `Reference architecture · illustrative` (top right). No customer names,
  no logos of customers, no prices, rates, man-days or contract values anywhere.

## Icons (real product icons, licensed for architecture diagrams)
Copy only the icons you use into `portfolio/architecture/icons/` (SVG preferred) and reference them relatively.
- Azure: `~/Library/Caches/nw-proposal-tools/msicons/Azure_Public_Service_Icons_V24/Azure_Public_Service_Icons/Icons/<category>/`
  (e.g. Azure OpenAI, AI Search, Document Intelligence, API Management, Logic Apps, Service Bus, Functions, Container
  Apps, Key Vault, Entra ID, Monitor, Sentinel, Defender, Storage, SQL, Cosmos DB, Front Door, Purview if present).
- Power Platform / Copilot: `~/Library/CloudStorage/OneDrive-Netways/Saudi Arabia/SATORP - Application Migration and Modernization/Proposal/_build/art/_src/_downloads/a2-power-platform-icons/`
  (Power Apps, Power Automate, Power BI, Dataverse, Copilot Studio `CopilotStudio_scalable.svg`, Agent 365 `Agent365_scalable.svg`).
- Microsoft 365: same `_downloads/a2-m365-icons/` (Teams, SharePoint, Outlook, Copilot if present; use the colour sets).
- Dynamics 365 and others: `~/.claude/skills/netways-proposal/kit/art_src/diagrams/logos/` (dynamics365, d365-customer-service,
  d365-finance-operations, dataverse, power-bi, azure-devops, entra-connect, sql-server, outlook, exchange…).
- Non-Microsoft (Liferay DXP, IBM webMethods, SAP, ServiceNow, WhatsApp): use a clean text label in a card with a
  simple neutral glyph (no third-party logo files unless you find an official SVG locally).
- Fabric / OneLake: use the Azure or Power BI icon set's Fabric icon if present, else a labelled card.

## The 13 slides (content is fixed; design is yours)
1. **Cover.** "Architecture, *made visible*." Subtitle: "Solution Architecture Portfolio · Pre-Sales & Solution
   Architecture · Innovation & Adoption". Name "Mohamad Hazeem", role line "Innovation & Adoption Manager ·
   Pre-Sales & Solution Architecture Lead · Riyadh". Stat strip of 4 tiles: `660+` won opportunities contributed ·
   `190+` customers · `150M+ SAR` new annual recurring revenue influenced · `14` certifications. Gold particle backdrop.
2. **How I win: the pre-sales engine.** Horizontal pipeline of 8 stages: RFP & discovery → Qualification & win themes
   → Solution architecture → Effort, licensing & commercial model → Technical proposal → Financial proposal →
   Demo / proof of concept & orals → Award & handover. Under it an "AI copilots" band spanning the stages (RFP
   analysis, customer research, architecture drafts, estimation models, mock-ups, proposal QA) and a "Human gates"
   row (bid/no-bid, architecture review, pricing approval, final read). Callouts: "Answers in days, not weeks",
   "Arabic & English", "Compliance matrix to every requirement".
3. **Enterprise CRM & customer experience on Dynamics 365.** Channels (web portal, mobile app, WhatsApp, email,
   contact centre, walk-in) → Dynamics 365 Customer Service / Sales / Customer Insights on Dataverse → Power Automate
   + business process flows → Integration layer (Azure API Management, Logic Apps, Service Bus; IBM webMethods ESB) →
   back-office systems (ERP, document management, national identity & payment gateways shown generically as
   "National SSO", "Payment gateway") → Analytics (Microsoft Fabric, Power BI). Side rail: Entra ID, Key Vault,
   Defender, audit.
4. **Dynamics 365 ERP for the public sector.** Finance, Supply chain, Procurement, Projects, HR & Payroll modules →
   integrations: multi-bank host-to-host, e-invoicing (tax authority), payroll protection & social insurance
   (generic labels), budget & grants, data warehouse; deployment and environments strip (Dev → Test → UAT → Prod,
   LCS / Power Platform admin, DevOps pipelines).
5. **Agentic AI on Microsoft: reference architecture.** Users in Teams, Microsoft 365 Copilot, Copilot Cowork, web,
   WhatsApp, voice → Agent orchestration (Copilot Studio agents, Azure AI Foundry agents) → **Tool gateway (MCP)**
   with Entra sign-in, approvals, rate limits, audit log → systems of record (Dynamics 365, SAP S/4HANA, ServiceNow,
   SharePoint) → Knowledge (Azure AI Search vector + semantic, Fabric OneLake) → Models (Azure OpenAI, small models
   for evaluation) → Governance band: agent registry, autonomy levels, human-in-the-loop, kill switch, content safety,
   Purview. Numbered flow 1–6 from a user request to an approved action.
6. **Document intelligence and RAG over Arabic archives.** Scans & legacy archives → Azure Document Intelligence (Arabic
   & English OCR, layout) → chunk, enrich, embed → Azure AI Search (hybrid vector + keyword) → Azure OpenAI answers
   with citations in a chat app → Fabric Lakehouse + Power BI for usage and quality. Side: evaluation loop (golden
   questions, groundedness score), access trimming per user.
7. **Digital experience platform for a multi-entity government portal (Liferay DXP).** One platform, many sites
   (e.g. 16 entities shown as 16 small tiles), shared design system, e-services with Kaleo workflows, search
   (Elasticsearch), personalisation engine, headless APIs to mobile apps, CRM back office (Dynamics 365), SSO, WCAG
   2.1 AA badge, CDN/WAF in front, analytics. Show the scale: "80+ workflows · 45 e-services" as an illustrative band.
8. **AI contact centre in Saudi and Gulf Arabic.** Voice / WhatsApp / web chat → Copilot Studio front line (intent,
   caller verification, resolve) → hand-off with summary → Dynamics 365 Contact Center agent desktop (live assist,
   knowledge, next best action) → QA scoring of 100% of calls → supervisor view (Copilot Cowork). KPIs as illustrative
   tiles (containment, AHT, CSAT) without numbers or with "↑ / ↓" only.
9. **Integration & multi-bank treasury.** ERP ↔ integration hub (API Management, Logic Apps, Service Bus, or IBM
   webMethods) ↔ 4–6 banks (host-to-host SFTP and APIs, ISO 20022 payments & statements), reconciliation engine,
   exceptions to a Power Apps workbench, monitoring & alerts. Show message types (pain.001, camt.053) as small tags.
10. **Security & compliance by design.** Zero trust layers: identity (Entra ID, Conditional Access, PIM, MFA), devices
    (Intune), data (Purview DLP, sensitivity labels, Key Vault, customer-managed keys), apps (Defender for Cloud
    Apps), SOC (Microsoft Sentinel + an AI SOC analyst agent), in-country data residency. A compliance column mapping
    controls to frameworks: NCA ECC, PDPL, SAMA CSF, ISO 27001.
11. **From idea to Microsoft Marketplace: the Product Factory.** Stage-gated flow: Idea intake (Inception agent in
    Teams) → G1 committee score → Build (core + thin customer layer) → G2 quality gate → Launch kit → G3 ready to sell →
    Microsoft Marketplace SaaS offer (editions, plans, tenant-bound licence) → G4 lifecycle reviews. Side: "20+
    accelerators & AI agents" as a mosaic of small named tiles (HR Assistant, Recruitment, Onboarding, Finance Agents,
    Contact Center, SOC, Legal, Compliance, Tender, Agent Control Tower, Property Sales & Leasing, Auto Leasing,
    Grants, Attendance, Innovation Studio).
12. **Anatomy of an estimate: how a winning price is built.** Stacked layers (no numbers): scope & quantities →
    effort model by workstream and phase → resource plan by seniority and week → licences (term, SKU, margin policy
    shown as "policy", no %) → support model (Gold / Platinum) → risks & contingency → fair-market band (low / fair /
    high) with our price in the fair band → payment milestones. Callout: "Every number traceable to a requirement".
13. **Closing.** "Let's build *what's next*." Contact: linkedin.com/in/mohamad-hazeem-27a08228a ·
    mohamadhazeem.github.io · mhamadhazeem2001@gmail.com. A thin row of the platforms: Dynamics 365, Power Platform,
    Microsoft 365 Copilot, Azure OpenAI, Fabric, Liferay DXP, IBM webMethods (icons where available).

## Files to produce
- `portfolio/architecture/slides/01-cover.html` … `13-closing.html` (one self-contained page each, sharing
  `portfolio/architecture/slides/theme.css`), plus `portfolio/architecture/index.html` that shows all slides in order
  (for print: each slide one 1920×1080 page, `@page { size: 1920px 1080px; margin: 0 }`).
- `portfolio/architecture/build.sh`: renders with headless Google Chrome
  (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome --headless=new --user-data-dir=<tmp>
  --virtual-time-budget=15000`): (a) `--print-to-pdf` of `index.html` →
  `portfolio/architecture/out/Mohamad-Hazeem-Solution-Architecture-Portfolio.pdf` (13 pages, landscape, < 15 MB);
  (b) `--screenshot --window-size=1920,1080 --force-device-scale-factor=2` of each slide → `out/png/NN-name.png`.
  If your sandbox cannot launch Chrome, still write build.sh; the orchestrator runs it.
- Check your own work visually with your headless browser (Playwright MCP) at 1920×1080: open each slide file and
  look for overlap, clipping, missing icons, text under 20 px, misalignment. Fix until clean.

## Acceptance criteria
- 13 slides, all content above present, every icon file resolves (no broken images), no text < 20 px (titles ≥ 56),
  no overlapping or clipped elements, consistent theme, the "Reference architecture · illustrative" chip on slides 3–10.
- No customer names, logos, prices, rates, man-days or contract values anywhere.
- `build.sh` is executable and documented in a short `portfolio/architecture/README.md`.

## Report (final message, ≤ 15 lines)
Files created, whether build.sh ran in your sandbox, icon sources used, anything you could not do, and your own
honest 0–10 score per slide with the one weakest point of each.
