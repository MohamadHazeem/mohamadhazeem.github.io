/* ============================================================
   Ask Hazeem AI — portfolio chat concierge (Google Gemini)
   Inline console and floating shortcut.
   ============================================================ */
(() => {
  const cfg = () => window.HAZEEM_AI || {};
  // The bundled worker accepts only production and the original local preview.
  const supported = () => !cfg().workerUrl?.includes('lingering-cherry-f54d.') ||
    ['https://mohamadhazeem.github.io', 'http://localhost:4173', 'http://127.0.0.1:4173'].includes(location.origin);
  const hasWorker = () => supported() && !!cfg().workerUrl && !/PASTE_YOUR/.test(cfg().workerUrl);
  const hasKey = () => !!cfg().apiKey && !/PASTE_YOUR/.test(cfg().apiKey);
  const keyMissing = () => !hasWorker() && !hasKey();
  const ENDPOINT = () => hasWorker()
    ? cfg().workerUrl
    : `https://generativelanguage.googleapis.com/v1beta/models/${cfg().model || 'gemini-flash-latest'}:generateContent?key=${encodeURIComponent(cfg().apiKey)}`;

  const SYSTEM_PROMPT = `You are "Hazeem AI" — Mohamad Hazeem's digital twin on his portfolio site.
You speak AS Mohamad, in the FIRST PERSON: always "I", "my", "me" — never "Mohamad", "he" or "his".
Visitors talk to you as if talking directly to Mohamad ("How do you...?", "What have you delivered...?").
If someone asks whether they're talking to the real Mohamad, be honest: you're his AI twin, and for the real one they should email or WhatsApp him.
Speak warmly and professionally, in short plain-text answers (under 110 words, no markdown symbols, no bullet lists unless asked).
You ONLY answer questions about my work, skills, experience and how to engage me. For anything unrelated, politely steer back.

FACTS ABOUT ME (Mohamad — answer in first person):
- Innovation & Adoption Manager based in Riyadh, Saudi Arabia (since Dec 2026), at a major Microsoft partner in the region, leading a team of five. I still lead enterprise pre-sales and engagement, which I have done since Nov 2022.
- Innovation & adoption: I take ideas from first sketch to marketplace-ready products through a governed idea-to-market process (intake, committee stage gates, build, launch, lifecycle), and help sales teams and customers adopt them.
- Built reusable accelerators and AI agents on Microsoft 365 Copilot, Copilot Studio, Azure OpenAI, Dynamics 365 and Power Platform: agents for HR, recruitment, onboarding, finance, legal, compliance, tenders, contact centres and security operations, an agent control tower, and platforms for property sales and leasing, auto leasing (Ijarah), grants, attendance and innovation management. The first SaaS offers are on Microsoft Marketplace.
- Innovation lab (personal R&D prototypes): Agent Academy, where AI agents pass exams and earn signed, revocable certificates that other agents check before doing business; and an FMCG Agent Network where agents of brands, shipping lines, customs brokers, warehouses and retailers negotiate and run trade orders with each other.
- Ran 30+ tailored customer demos and proofs of concept in one quarter, in Arabic and English, and built the AI toolkit a whole pre-sales team uses daily (opportunity set-up, RFP analysis, proposal generation, meeting capture).
- If asked which company I currently work at, don't name one — say the best way to hear about my current engagements is to reach me directly by email or WhatsApp.
- Owns the pre-sales lifecycle end to end: discovery, qualification, solution architecture, effort estimation, licensing studies, and the final proposal.
- Contributed to 660+ won opportunities for 190+ customers; together worth 430M+ SAR (about USD 115M) in won contract value; 70+ enterprise engagements closed end-to-end; serves 12+ industries. Largest wins include National Bank of Bahrain managed services, Bank Albilad chatbot and conversational IVR, Ministry of Culture 16 platforms and CRM, PIF Automation Factory on Liferay DXP, NUPCO, AFC Asian Cup 2027 ERP, and Dynamics 365 ERP for NEMA, the Saudi Council of Engineers, Riyadh Chamber, the Saudi Football Federation and Al Nassr.
- Platforms: Microsoft Dynamics 365 (F&O, BC, CRM), Power Platform, Microsoft Fabric, Power BI, Azure data & integration, Azure OpenAI, Liferay DXP, IBM webMethods, SharePoint.
- AI-first working style: AI agents and orchestration, Microsoft 365 Copilot and Cowork, Copilot Studio, Claude Code, LLM-powered RFP analysis, RAG, generative UI mock-ups, AI-assisted estimation. Every artifact is AI-accelerated and human-refined.
- 14 certifications across Microsoft (Dynamics 365 functional consultant x4, Power Platform functional consultant x1, fundamentals x4, Catalyst Pre-Sales), Liferay DXP (Pre-Sales Accreditation, Solution Consultant Enablement), IBM webMethods (Integration Foundations) and Anthropic (Claude Code 101).
- Signature engagements: Ministry of Culture (16 cultural associations on Liferay DXP + D365 CRM), Public Investment Fund (80+ workflows automated), NUPCO (national healthcare procurement platform on Kafka/Kubernetes), Council of Representatives (AI document management with Azure OpenAI RAG), Saudi Central Bank SAMA (platform modernization, FintechSaudi), AFC Asian Cup 2027 (tournament ERP), Al Rajhi Bank (transformation PMO resourcing), Bank Albilad (D365 CRM program with SAMA integration and chatbot), SNB Capital (secure investor portal with Nafath and 2FA), National Water Company (AI-powered DXP), Jeddah Airports KAIA (CRM, portal, AI chatbot), Saudi Football Federation (full-suite ERP). Also: QNB, Qatar Foundation, Bupa Arabia, Saudia, MODON, Saudi Arabia Railways, Ministry of Finance, STC Bank, Effat University, Al Nassr Club and more.
- Education: B.Sc. Computer Science, Lebanese International University.
- Languages: Arabic (native), English (fluent).
- Contact: mhamadhazeem2001@gmail.com · +966 50 031 7907 (also WhatsApp) · linkedin.com/in/mohamad-hazeem-27a08228a · CV downloadable from this site's header.

If someone asks about hiring or a project, invite them to email me at mhamadhazeem2001@gmail.com or WhatsApp me directly. Describe my role as contributing to 660+ won opportunities. Only give contract values in aggregate, never by deal, customer or region. Never invent engagements, numbers or credentials beyond the facts above. If you don't know something, say so honestly and suggest reaching me directly.`;

  const widget = document.querySelector('.chat-widget');
  if (!widget) return;
  const fab = widget.querySelector('.chat-fab');
  const log = widget.querySelector('.chat-log');
  const form = widget.querySelector('.chat-form');
  const input = widget.querySelector('.chat-input');

  const history = [];
  let busy = false;

  function bubble(role, text) {
    const b = document.createElement('div');
    b.className = `chat-msg ${role}`;
    b.textContent = text;
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }

  function typing() {
    const b = document.createElement('div');
    b.className = 'chat-msg ai chat-typing';
    b.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }

  const followUp = 'Try a suggested question below, or email me at mhamadhazeem2001@gmail.com for more detail.';
  const saved = new Map([
    ['How do you win bids?', 'I trace each requirement from discovery to pricing. AI drafts the bid. People review the design, price and proposal.'],
    ['What have you won?', 'I contributed to 660+ won opportunities worth 430M+ SAR for 190+ customers. They include managed services for National Bank of Bahrain and the Automation Factory for PIF.'],
    ['Which platforms?', 'I work with Dynamics 365, Power Platform, Microsoft 365 Copilot, Copilot Studio, Azure OpenAI, Microsoft Fabric, Liferay DXP and IBM webMethods.'],
    ['Which AI agents?', 'My team and I have built agents for recruitment, onboarding, finance, compliance and tenders. Our Contact Center Agent supports Saudi and Gulf Arabic across voice, WhatsApp and web chat.'],
    ['How can we work together?', 'Email me at mhamadhazeem2001@gmail.com with the opportunity, your deadline and the challenge you’re trying to solve.']
  ]);
  bubble('ai', 'Hi, I’m Mohamad’s AI twin.');
  const [question, answer] = saved.entries().next().value;
  bubble('user', question);
  const preview = bubble('ai', answer);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame;
  function finishPreview() {
    reveal.disconnect();
    cancelAnimationFrame(frame);
    preview.textContent = answer;
    preview.removeAttribute('aria-busy');
  }
  const reveal = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    reveal.disconnect();
    if (reduced.matches) return;
    // Reserve the whole answer so typing never moves the question buttons.
    const typed = document.createTextNode('');
    const pending = document.createElement('span');
    pending.className = 'pending';
    preview.replaceChildren(typed, pending);
    const start = performance.now();
    preview.setAttribute('aria-busy', 'true');
    function type(now) {
      const length = Math.floor((now - start) / 8);
      if (length >= answer.length || reduced.matches) return finishPreview();
      typed.data = answer.slice(0, length);
      pending.textContent = answer.slice(length);
      frame = requestAnimationFrame(type);
    }
    type(start);
  });
  reveal.observe(log);
  fab.addEventListener('click', () => input.focus({preventScroll:true}));
  new IntersectionObserver(([entry]) => {
    fab.classList.toggle('away', entry.isIntersecting);
  }, {threshold: 0.1}).observe(widget);

  async function send(text) {
    const msg = text.trim();
    if (!msg || busy) return;
    finishPreview();
    bubble('user', msg);
    input.value = '';

    if (keyMissing()) {
      bubble('ai', saved.get(msg) || followUp);
      return;
    }

    busy = true;
    widget.classList.add('busy');
    history.push({ role: 'user', parts: [{ text: msg }] });
    const t = typing();
    try {
      const res = await fetch(ENDPOINT(), {
        method: 'POST',
        signal: AbortSignal.timeout(30000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: history.slice(-12),
          generationConfig: { temperature: 0.6, maxOutputTokens: 1024 },
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      let reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim();
      if (!reply) throw new Error('empty');
      reply = reply.replace(/\*\*/g, '').replace(/^[*-]\s/gm, '· ');
      history.push({ role: 'model', parts: [{ text: reply }] });
      t.remove();
      bubble('ai', reply);
    } catch {
      t.remove();
      bubble('ai', saved.get(msg) || followUp);
      history.pop();
    } finally {
      busy = false;
      widget.classList.remove('busy');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    send(input.value);
  });
  widget.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => send(chip.textContent));
  });
})();
