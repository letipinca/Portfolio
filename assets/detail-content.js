/* Case-study content for the Portfolio detail views.
   Block types:
     { h: "heading" }
     { p: "paragraph" }
     { html: "trusted inline markup" }
     { gallery: [ { src, alt } ] }
     { v: { id, caption } }                     -> placeholder frame
     { v: { src, alt, caption, crop } }         -> real image
   descriptor : one context line shown under the title (small, light)
   subtitle   : optional italic line under the title
   brands[]   : rendered as "Name. Name. Name." under the descriptor (no label) */
window.DETAIL_CONTENT = {
  xmas: {
    banner: "Production Lab",
    title: "Christmas at 1,500 m: From the Office to the Party",
    type: "Content Production",
    projectDate: "Dec 2026",
    pdfs: [],
    keywords: [
      "Content concept",
      "Shoot planning",
      "Short-form video",
      "Brand tone"
    ],
    brands: ["Vigilius Mountain Resort"],
    blocks: [
      { html: '<div class="flow">  <div class="flow__col flow__col--concept">    <div class="flow__k">01 · Concept deck</div>    <div class="flow__stack">      <a href="img/xmas-concept-p2.jpg" target="_blank" rel="noopener" class="flow__page flow__page--1"><img src="img/xmas-concept-p2.jpg" alt="Concept 2, December at home in the mountains"></a>      <a href="img/xmas-concept-p4.jpg" target="_blank" rel="noopener" class="flow__page flow__page--2"><img src="img/xmas-concept-p4.jpg" alt="Concept 4, From our workplaces to our Christmas party"></a>      <a href="img/xmas-concept-p6.jpg" target="_blank" rel="noopener" class="flow__page flow__page--3"><img src="img/xmas-concept-p6.jpg" alt="Shooting plan"></a>    </div>    <p class="flow__cap">Four concepts, three extra ideas and one shooting plan. Six pages, written in Italian for the team.</p>  </div>  <div class="flow__arrow" aria-hidden="true">&rarr;</div>  <div class="flow__col">    <div class="flow__k">02 · References</div>    <div class="flow__refs">      <figure class="flow__reffig"><a class="flow__ref" href="https://vm.tiktok.com/ZN8VYFTrV/" target="_blank" rel="noopener"><img src="img/xmas-ref-jojogettingdressed.jpg" alt=""><span><em>one gesture opens a world</em></span></a><figcaption class="credit">Credits: @jojogettingdressed on TikTok</figcaption></figure>      <figure class="flow__reffig"><a class="flow__ref" href="https://vm.tiktok.com/ZN8VYegwb/" target="_blank" rel="noopener"><img src="img/xmas-ref-lilywalshchugg.jpg" alt=""><span><em>place, life, detail</em></span></a><figcaption class="credit">Credits: @lilywalshchugg on TikTok</figcaption></figure>      <figure class="flow__reffig"><a class="flow__ref" href="https://vm.tiktok.com/ZN8VYYkGN/" target="_blank" rel="noopener"><img src="img/xmas-ref-bradenjstanley.jpg" alt=""><span><em>a question as the hook</em></span></a><figcaption class="credit">Credits: @bradenjstanley on TikTok</figcaption></figure>      <figure class="flow__reffig"><a class="flow__ref" href="https://vm.tiktok.com/ZN8VYeGAN/" target="_blank" rel="noopener"><img src="img/xmas-ref-beautyworks.jpg" alt=""><span><em>one person, two worlds</em></span></a><figcaption class="credit">Credits: @beautyworks on TikTok</figcaption></figure>    </div>    <p class="flow__cap">What I took from each was the mechanism, not the look. Tap to watch the originals.</p>  </div>  <div class="flow__arrow" aria-hidden="true">&rarr;</div>  <div class="flow__col">    <div class="flow__k">03 · Final film</div>    <div class="flow__finals flow__finals--one">      <figure><video src="video/xmas-office-to-party.mp4" poster="img/xmas-office-to-party-poster.jpg" muted loop playsinline autoplay preload="metadata" onclick="this.muted=!this.muted"></video><figcaption>From the office to the Xmas party<em>Concept 2 + Concept 4</em></figcaption><div class="credit">Credits: @vigiliusmountainresort on IG</div></figure>          </div>    <p class="flow__cap">Tap the video for sound.</p>  </div></div>' },
      { h: "The Brief" },
      { p: "Vigilius Mountain Resort wanted Christmas content built around the staff Secret Santa and aperitivo. Three requirements: show the hotel, show the team celebrating, and stay as calm and refined as the brand, while still feeling warm and festive." },
      { p: "The tension was clear from the start. A staff party is spontaneous and loud; the Vigilius voice is quiet, natural and design-led. The work was to find formats in which both could live in the same frame." },
      { h: "From References to Concepts" },
      { p: "I built the moodboard from short-form videos and broke each one down into the mechanism that makes it work: a single gesture that opens a world, an alternation of place, people and detail, a question that keeps the viewer watching, one person in two worlds linked by an object. Each mechanism became a concept written for Vigilius." },
      { html: '<ol class="concepts"><li><b>A perfect Christmas Eve at 1,500 m.</b> One POV take: a hand opens the Stube door, the party, then out again into the falling snow.</li><li><b>December at home in the mountains.</b> Fast clips alternating place, people and detail, cut twice from the same footage: one lively, one slow and candlelit.</li><li><b>The whole Vigilius family.</b> One line of dialogue per language, German, Italian, English, opens the door onto the party.</li><li><b>From our workplaces to our Christmas party.</b> Each department lifts its own object to the lens, and lowers a glass at the party.</li></ol>' },
      { p: "Every concept carries a detail only Vigilius can claim: the altitude, the cable car, the larch-wood Stube, a team that moves between German, Italian and English in the same sentence." },
      { h: "Planning the Shoot" },
      { p: "Shoot once, keep every option open. Rather than commit to one idea in advance, I mapped every concept onto one shooting day, so that each moment of the evening could feed more than one edit. Light set the schedule: the party happens at night, so every exterior had to be filmed at blue hour to keep the illusion intact." },
      { html: '<table class="sched"><thead><tr><th>When</th><th>What I filmed</th><th>Feeds</th></tr></thead><tbody><tr><td>Daytime</td><td>Decorated hotel, Stube laid for the party, material details, snow and cable car; each colleague at work with their object</td><td>2 · 4</td></tr><tr><td>Blue hour</td><td>Exterior with the lights on, snow under the lamps</td><td>1 · 2 · 3</td></tr><tr><td>Before the party</td><td>Dialogue, gifts under the tree, aperitivo table from above</td><td>2 · 3</td></tr><tr><td>During</td><td>POV through the door, toasts, gift exchange, second halves of every transition</td><td>All</td></tr><tr><td>End of evening</td><td>Exit into the snow, group toast to camera</td><td>1 · 3 · 4</td></tr></tbody></table>' },
      { p: "Technical spec: vertical 9:16, 4K at 30 fps and 60 fps for slow motion, exposure and focus locked, warm light only, every key moment taken twice. Organisation: a list of colleagues with their department and object, consent collected before the party, music checked in the company accounts, and a priority order in case time ran short: Concept 2, then 4, then 1." },
      { h: "The Output" },
      { p: "The published film is a deliberate blend of two concepts. From Concept 4 it takes the structure: each colleague appears at work with the object of their department, and a single gesture carries them into the party. From Concept 2 it takes the rhythm: snow outside, the decorated hotel and the team inside, alternating place, people and detail. The result shows the hotel, the people and the celebration in one piece, in the calm register of the brand. I handled the full cycle: concept, shooting and edit." },
      { h: "What This Project Shows" },
      { html: '<div class="shows"><p class="shows__text">Taste is decided before the camera is switched on. Planning the evening like a project, with dependencies, light windows and a fallback order, is what made it possible to blend two concepts in the edit without losing a single shot. The film holds the whole evening, from the first desk to the last toast, and still sounds like Vigilius.</p><div class="me"><figure class="me__img"><img src="img/xmas-me-filming.jpg" alt="Letizia filming the Christmas party with her phone"><div class="credit">Still from @vigiliusmountainresort on IG</div></figure><svg class="me__arrow" viewBox="0 0 160 110" aria-hidden="true"><path d="M6 8 C 58 0, 104 30, 130 88" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M121 82 L 131 92 L 136 78" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="me__note"><p class="me__text">that&rsquo;s me, behind the camera</p><p class="me__sub">Concept, shooting and edit, on one phone and a light-blue case.</p></div></div></div>' },
      { html: '<div class="endcta"><p class="endcta__next">Next, a different kind of planning: <a href="#" data-open-detail="uaepilot">a luxury market entry, mapped in 65 weeks &rarr;</a></p><p class="endcta__alt">or <a href="#contact" data-detail-contact>get in touch</a></p></div>' }
    ]
  },

  uaepilot: {
    banner: "Business Intelligence & Strategic Reasoning",
    title: "Aquaelle UAE Hospitality Retail Pilot: Planning a Luxury Market Entry",
    type: "Academic Project",
    projectDate: "Nov 2026",
    pdfs: [],
    keywords: [
      "Project planning",
      "Critical path & stage-gates",
      "Budget & risk control",
      "Luxury hospitality retail"
    ],
    brands: ["Aquaelle"],
    blocks: [
      { h: "The Brief & Problem Space" },
      { p: "Aquaelle is a Swiss label of modest, sustainable luxury swimwear, made in Europe from regenerated ECONYL® nylon and sold mainly online. At CHF 160 to 500 per piece, two barriers hold back purchases: customers cannot judge the fit, and they cannot feel the fabric. In October 2026 the brand shifted its priority from content-led awareness to sales and retail partnerships." },
      { p: "The central question: how does a small, founder-led brand open a physical sales channel abroad without betting the company on it?" },
      { h: "Research & Rationale" },
      { p: "Three choices shaped the plan, each tested against an alternative. The market: the United Arab Emirates, because modest luxury is mainstream there, resorts are concentrated in a small area, and the October-to-April high season runs opposite the European summer, giving Aquaelle sales when its home market is quiet. The channel: luxury hotels, resorts and beach clubs rather than department stores or marketplaces, because guests are already in a resort mindset and boutiques stock few brands, which allows a low-volume entry. The format: a time-limited pilot rather than a full launch, because it caps financial exposure while producing evidence." },
      { p: "The method follows the same logic. Goals and methods are well defined and the season opening on 1 October 2027 cannot move, so a predictive Waterfall plan with stage-gates fits better than an agile one. The only uncertain variable, which partners will sign, is isolated in the first phase and closed by a gate before any production money is committed." },
      { v: { src: "img/uae-wbs.jpg", alt: "Three-level work breakdown structure of the Aquaelle UAE Hospitality Retail Pilot", caption: "Visual 1. Three-level work breakdown structure: six deliverables, each broken into work packages that close with a verifiable artifact." } },
      { h: "Proposed Solution" },
      { p: "The pilot places modular Aquaelle corners in three to four luxury properties in Dubai and Abu Dhabi for the 2027/28 season. Each element answers a specific customer problem: try-on cabanas and full looks on mannequins for fit doubt, fabric swatches and trained partner staff for the touch barrier, a \"Designed in Switzerland · Made in Europe\" plaque and a storytelling guide for the brand's credentials. Import route, compliant labels and an AED price list are resolved before any stock is shipped." },
      { p: "The plan runs for 65 weeks, from March 2027 to May 2028, across seven phases. Each phase closes with a gate that has entry and exit criteria, a signed artifact and a named approver. The critical path runs through partner agreements, kit design, fixture production, customs, installation and launch, protected by a four-week buffer before the season opens." },
      { v: { src: "img/uae-gantt.jpg", alt: "Gantt chart with critical path, milestones and contingency buffer", caption: "Visual 2. Gantt chart: critical path in red, float in grey, milestones and the four-week contingency buffer before the 1 October 2027 opening." } },
      { h: "Budget, Risk & Measurable Results" },
      { p: "The pilot requires 145 person-days and a total budget of CHF 147,550, reserves included. Funding is released in three tranches tied to gates, so that production money is committed only after at least three partners have signed." },
      { v: { src: "img/uae-budget.jpg", alt: "Time-phased cost baseline and funding tranches", narrow: true, caption: "Visual 3. Time-phased cost baseline: cumulative spend against the three funding tranches released at Gates 0, 1 and 4." } },
      { p: "Success is measured against five SMART objectives: three to four signed placements by Gate 1 (May 2027); all corners trading by 1 October 2027; at least 60% sell-through of pilot stock by April 2028; a measurable base of new GCC customers, tracked through partner sales records and QR sign-ups; and an evaluation report that supports a go/no-go decision on scaling." },
      { v: { src: "img/uae-value.jpg", alt: "Pilot value forecast across three sell-through scenarios", narrow: true, caption: "Visual 4. Pilot value forecast across low, target and high sell-through scenarios." } },
      { p: "At the 60% target the pilot generates about CHF 17,280 in contribution. It is not designed to recover its set-up costs in one season, and the plan says so openly: its value is evidence. Each site breaks even on recurring costs at about 53% sell-through, and the fixtures can be reused in later seasons, which turns the first season into an investment in a repeatable channel." },
      { h: "What This Project Shows" },
      { p: "A plan is only as good as its control points. The most useful decision in this project was not the market or the format, but where to place the gates: putting the partner decision first means that every franc spent afterwards goes into a channel that already has buyers. It is the logic I bring to coordinating projects today: protect the date that cannot move, and release commitment only when the evidence is there." },
      { html: '<p class="detail__cta"><em>Full case study available on request. &rarr; <a href="#contact" data-detail-contact>Contact</a></em></p>' }
    ]
  },

  nespresso: {
    banner: "Business Intelligence & Strategic Reasoning",
    title: "Brand Repositioning & Omnichannels Strategy: Nespresso",
    type: "Academic Project",
    projectDate: "Apr 2025",
    descriptor: "Brand repositioning — Premium FMCG — Consumer research",
    pdfs: [],
    keywords: [
      "Brand repositioning",
      "Primary qualitative research",
      "Sustainability communication",
      "Omnichannel strategy"
    ],
    brands: ["Nespresso", "Lavazza", "Illy", "Dolce Gusto"],
    blocks: [
      { h: "The Brief & Problem Space" },
      { p: "Nespresso holds an undisputed leadership position in the premium single-serve coffee market, present in over 80 countries with a distribution model built on exclusivity and aspirational brand equity. Yet beneath this apparent strength lies a structural risk: an ageing active customer base increasingly at odds with the brand's long-term growth ambitions." },
      { p: "This project was initiated following a direct visit to Nespresso's Customer Relations Centre in Sion, Switzerland (October 2023), during which brand representatives identified three strategic priorities (premium image maintenance, future market vision, and innovation) and explicitly acknowledged the urgency of acquiring younger consumers. This primary qualitative insight formed the foundation of the subsequent strategic analysis." },
      { p: "The central challenge: how does a luxury-positioned brand attract consumers aged 18–30, who are financially constrained yet aspirationally aligned, without diluting the premium equity that defines it?" },
      { h: "Rationale & Strategic Methodology" },
      { p: "To map the full competitive and contextual landscape, I applied a layered analytical framework: PESTEL to identify macro-environmental forces shaping consumer behaviour (particularly the accelerating relevance of sustainability as a purchasing driver), Porter's Five Forces to assess competitive pressure following Nespresso's patent expiration, a 4P Marketing Mix audit to surface distribution and communication gaps, and a SWOT synthesis to prioritise the most actionable strategic levers." },
      { p: "Three key insights emerged from this analysis:" },
      { p: "First, Nespresso's selective distribution model, its greatest brand asset, simultaneously acts as an acquisition barrier for younger consumers who have lower spontaneous brand encounter rates. Second, sustainability communication, while strategically important, risks generating anxiety and disengagement among the very demographic Nespresso is trying to reach, a phenomenon I identified as \"sustainability fatigue.\" Third, the dominant cultural shift away from hustle culture toward slow living and self-care rituals creates an underexploited brand alignment opportunity for a product that is, at its core, a daily ritual." },
      { v: { src: "img/Nespresso 1.png", alt: "Positioning map plotting Nespresso against competitors on Brand Premium-ness and Gen Z Accessibility", narrow: true, caption: "Visual 1. The Positioning Map: a two-axis map plotting Nespresso against competitors (Lavazza, Illy, Dolce Gusto, private-label capsules) on Brand Premium-ness (vertical) and Gen Z Accessibility (horizontal)." } },
      { h: "Proposed Solution & Core Strategy" },
      { p: "The strategy rests on two integrated pillars:" },
      { p: "Pillar 1: Reframe the ritual, not the product. Rather than repositioning Nespresso as a \"younger\" brand (which would risk alienating its existing base), the proposed campaign reframes the consumption moment itself. The creative concept, internally defined as La Coccola (The Comfort Ritual), positions Nespresso as the anchor of a slow, intentional daily routine: the antithesis of hustle culture. This is communicated through organic product placement with lifestyle content creators across Instagram and TikTok, prioritising ambient authenticity over direct sponsorship formats." },
      { p: "Pillar 2: Make sustainability invisible by making it unconditional. The #MadeWithLoveNespresso initiative removes the cognitive burden of sustainability from the purchase decision entirely. A QR code placed on all packaging, replacing the generic \"Made in [country]\" label, gives sustainability-conscious consumers on-demand access to the brand's full environmental commitments, while leaving the core experience uninterrupted for consumers who don't wish to engage with that layer. The strategic premise: Nespresso's target consumer has already chosen to invest in quality. The message becomes \"sustainability has already been handled for you\", a shift from obligation to trust." },
      { v: { src: "img/Nespresso 2.png", alt: "The Two-Pillar Strategy Map for Nespresso, Reframe the Ritual and Make Sustainability Unconditional", narrow: true, caption: "Visual 2. The Two-Pillar Strategy Map: Pillar 1 (Reframe the Ritual): target, channels, content format, tone of voice. Pillar 2 (Make Sustainability Unconditional): QR code mechanic, key message, associated KPI." } },
      { h: "Success Metrics & Business Impact" },
      { p: "The effectiveness of this strategy would be measured across three dimensions: acquisition (new customer registrations in the 18–30 demographic, tracked via boutique visits and digital sign-ups post-campaign), engagement (TikTok and Instagram organic reach and save rate among target age cohort, benchmarked against category average), and brand perception (Net Promoter Score shift among younger segments, measured through pre/post campaign surveys at Nespresso Boutiques)." },
      { p: "A secondary indicator: QR code scan rate as a proxy for sustainability engagement depth, distinguishing passive brand trust from active environmental interest." },
      { h: "What I Would Do Differently Today" },
      { html: '<p class="detail__hsub">A September 2026 Retrospective</p>' },
      { p: "Revisiting this project, two gaps stand out. The social media strategy, while directionally sound, lacks competitive benchmarking: at the time I did not systematically analyse how comparable premium FMCG brands (Nespresso's true competitive set in terms of brand positioning, not just product category) were activating Gen Z acquisition. I would now build that layer first, before proposing channels or formats." },
      { p: "More substantially, I underestimated the distribution dimension of the Gen Z acquisition problem. The real barrier is not communication; it is trial. A younger consumer who has never entered a Nespresso Boutique has no experiential entry point into the brand. Today, I would complement the content strategy with a dedicated trial architecture: pop-up experiences embedded in contexts already inhabited by the target demographic (university campuses, co-working spaces, boutique gyms), designed to generate first-touch brand encounters outside the traditional retail environment. The content strategy would then function as amplification of real-world experience, not as a substitute for it." }
    ]
  },

  socialite: {
    banner: "Business Intelligence & Strategic Reasoning",
    title: "Scaling Without Dilution, a Strategic Growth Roadmap for The Socialite Family",
    type: "Academic Project",
    descriptor: "Growth strategy — DNVB scaling — Operations design",
    projectDate: "Jun 2026",
    pdfs: [{ url: "files/the-socialite-family-strategic-plan.pdf", label: "Download PDF" }],
    keywords: [
      "DNVB scalability",
      "Ecosystem orchestration",
      "Operations design",
      "24-month roadmap"
    ],
    brands: ["The Socialite Family"],
    blocks: [
      { h: "The Brief & Problem Space" },
      { p: "The Socialite Family is a French Digitally Native Vertical Brand (DNVB) operating in the €51 billion European premium home furnishings sector. Since pivoting from a design publication to a direct-to-consumer label in 2017, the brand has built an organic community of over 300,000 followers at near-zero customer acquisition cost, a frontend performance that most funded competitors cannot replicate." },
      { p: "Yet this commercial strength conceals a structural paradox: the same artisan-centric supply model that generates premium brand equity actively limits scalable growth. Sourcing from a fragmented network of small-batch European craft workshops imposes rigid manufacturing ceilings, while outsourced white-glove logistics expose high-ticket deliveries to transit damage that directly erodes brand trust. Simultaneously, the brand's expanding B2B commercial architecture pipeline, a high-margin growth lever, is slowed by manual, consumer-facing administrative workflows designed for D2C, not corporate clients." },
      { p: "The central challenge: how does a premium scale-up resolve its backend constraints without industrialising the artisan core that justifies its pricing?" },
      { h: "Rationale & Strategic Methodology" },
      { p: "Cost leadership is structurally incompatible with The Socialite Family's market position. Any attempt to compete on scale against mass-market furniture conglomerates would require capital investments that destroy the brand's differentiated equity. The strategic guardrail is therefore Porter's Differentiation Focus: all operational decisions must protect, not compromise, the premium niche positioning." },
      { p: "To achieve capital-efficient scalability within this constraint, the strategy is built on Jacobides' Ecosystem Orchestration model: rather than owning manufacturing or logistics infrastructure, The Socialite Family acts as a digital anchor coordinating independent craft workshops, outsourced fulfillment, and a B2B client ecosystem through targeted information architecture. The key insight is that the scalability paradox is not a production problem; it is an information asymmetry problem. Solving information flow resolves supply chain friction without touching the artisan production rhythm that defines the brand." },
      { p: "Implementation architecture was structured using the McKinsey 7S Framework to ensure hard structural updates aligned with the brand's soft cultural attributes, and Kotter's change model to manage adoption resistance from heritage artisan partners who typically reject complex institutional platforms." },
      { h: "Proposed Solution & Core Strategy: The Three Pillars" },
      { p: "Pillar 1: The Artisan Capacity Network. A lightweight mobile-accessible extranet shares real-time community engagement data directly with craft workshops, generating predictive capacity forecasts eight weeks ahead of purchase orders. Artisans pre-arrange raw materials based on demand signals, eliminating intermediate inventory costs without imposing production quotas. Critically, a permanent parallel testing protocol allocates a minor pipeline percentage to limited capsule collections with newly scouted workshops, constructing a vetted supply reserve that can absorb sudden demand scaling without disrupting consolidated partners." },
      { p: "Pillar 2: The Atelier Co-Lab. An asynchronous B2B digital workspace enables commercial architects and interior designers to upload project moodboards, 3D files, and customisation annotations before any human consultation. Background automation handles VAT validation, lead logging, and pro-forma drafting, reclaiming operational hours that internal teams reinvest into high-empathy, one-on-one design consulting. The model expands B2B market share without expanding headcount, and without diluting the boutique relational culture that retains premium clients." },
      { p: "Pillar 3: Predictive Care & SLA Trust. High-ticket logistics are restructured from reactive outsourcing to a data-driven compliance model: carrier networks are held to strict Service Level Agreements benchmarked against transit error rates (target: Damage/Km < 0.5%). Custom high-density eco-protective packaging, developed internally and embedded at the point of artisan origin, structurally reduces damage frequency before items enter external transit. Any delay triggers an automated \"Empathy Care\" protocol, proactively managing client expectations and protecting B2B timelines." },
      { v: { src: "img/TSF 1.png", alt: "The Socialite Family three-horizon implementation roadmap with KPIs, targets, and estimated costs", narrow: true, caption: "Visual. The Three-Horizon Roadmap: KPIs, targets, and estimated cost per phase across the 24-month implementation." } },
      { h: "Implementation Timeline & Success Metrics" },
      { p: "The roadmap deploys across three sequential horizons over 24 months: Horizon 1 (Months 1–6), Operational Stabilisation: Artisan Extranet pilot with five consolidated workshops; packaging R&D and custom mold production; logistics SLA baseline establishment. Horizon 2 (Months 7–14), Ecosystem Scaling: Atelier Co-Lab B2B platform launch; preliminary project phase automation; full logistics data infrastructure deployment. Horizon 3 (Months 15–24), Full Orchestration: continuous supplier scouting and capsule collection validation; complete frontend-backend data integration; ecosystem ROI analytics." },
      { p: "Performance is measured across four dimensions: operational (40% reduction in manual B2B administrative labour by Month 12), logistical (Damage/Km < 0.5% within the first six months), commercial (+15% B2B pipeline conversion rate by Month 14), and strategic (consolidated reserve bench of validated new artisan partners by Month 24)." },
      { h: "What I Would Do Differently Today" },
      { html: '<p class="detail__hsub">A September 2026 Retrospective</p>' },
      { p: "The strategy's central thesis, that the scalability paradox is an information problem, not a production problem, still holds. What I would strengthen is the financial modelling layer. The roadmap identifies KPIs but does not quantify the revenue impact of resolving each bottleneck. Specifically: what is the estimated annual revenue unlocked by a 15% increase in B2B conversion rate, given the brand's current €5-10M turnover? What is the cost of a single high-ticket transit damage incident expressed as a percentage of item margin? Building a simple contribution model around these figures would have transformed the proposal from strategically rigorous to financially investable, the language that matters most to a brand owner or growth investor evaluating whether to fund the roadmap." },
      { p: "I would also have pushed harder on the B2B pricing strategy. The Atelier Co-Lab enables premium service differentiation for commercial architects, but the strategy does not explore whether this enhanced service justifies a B2B pricing premium above standard D2C margins. That gap represents potentially the most valuable untested commercial lever in the entire proposal." }
    ]
  },

  evt: {
    banner: "Business Intelligence & Strategic Reasoning",
    title: "EVT Limited — Capital Efficiency & Operational Transformation",
    type: "Academic Project",
    descriptor: "Financial analysis — Asset-heavy hospitality — Capital efficiency",
    projectDate: "Apr 2026",
    pdfs: [{ url: "files/evt-limited-capital-efficiency.pdf", label: "Download PDF" }],
    keywords: [
      "DCF modelling",
      "Capital efficiency",
      "Operational automation",
      "Business case"
    ],
    brands: ["EVT Limited", "SiteMinder", "citizenM", "QC Terme"],
    blocks: [
      { h: "The Brief & Problem Space" },
      { p: "EVT Limited is Australia's largest integrated hospitality and leisure group (cinema, hotels, entertainment) built on a $2.59 billion asset base that generates a net profit margin of only 2.67% and a return on equity of 3.51%. The gap between EBITDA strength (23.73%) and net profit is not a revenue problem. It is a structural cost problem: depreciation-heavy fixed assets and a labour-intensive administrative model that hasn't evolved alongside the group's premium brand positioning." },
      { p: "The question this business case addresses: how does an asset-heavy premium operator expand margins without divesting the physical assets that define its competitive advantage?" },
      { h: "Rationale & Strategic Methodology" },
      { p: "Three investment paths were evaluated against EVT's financial reality and brand constraints. Digital transformation (reducing OTA dependency) was necessary but insufficient as a primary margin driver. Asset-light transition (divesting properties) would resolve the depreciation drag but destroy the operational autonomy that makes QT Hotels and Rydges premium; ceding control to third-party landlords introduces brand erosion risk that outweighs the financial benefit." },
      { p: "The recommended path, Operational Excellence and Integrated Automation, was selected for a specific reason: it addresses the cost structure without touching the asset base. A Balanced Scorecard analysis confirmed the causal chain: weakness in the Internal Business Perspective (high asset maintenance costs, manual administrative labour) was directly suppressing Financial Perspective outcomes. Fixing the internal process layer was the highest-leverage intervention available." },
      { p: "Financial modelling used a CAPM-derived WACC of 7.50% (Beta 1.02, Rf 4.00%, ERP 6.00%, after-tax cost of debt 4.55%) applied to an 18-year DCF horizon, with explicit savings ramp assumptions: 10% in Year 1 (pilot phase), 20% in Year 2, 30% from Year 3 as automation scales across the portfolio." },
      { p: "A comparative benchmarking exercise against SiteMinder, an asset-light hospitality technology competitor, provided the efficiency gap quantification: EVT's Asset Turnover stands at 0.48 vs. SiteMinder's 1.74, illustrating the structural penalty EVT pays for ownership without optimisation." },
      { h: "Proposed Solution & Core Strategy" },
      { p: "Project EVT Evolution rests on a strategic paradox: automating to humanize. The initiative does not reduce the human presence in EVT's premium environments; it elevates it by removing administrative burden from the guest journey and redirecting human attention toward emotionally resonant experiences." },
      { p: "Two concepts operate in tandem. First, the automation of friction points: manual check-ins, ticket processing, billing coordination, and energy management are classified as Obsolete processes (high labour cost, zero guest experience contribution) and systematically replaced by smart kiosks, IoT keyless entry, AI-managed energy grids, and a proprietary EVT App integrated across hotels and cinemas." },
      { p: "Second, human capital re-deployment: staff freed from Obsolete roles are transitioned into Exceptional functions that machines cannot replicate. A Hybrid Role model allows staff to split their week between system management and creative hospitality: Yoga instructors, artisan baristas, resident DJs, bespoke event coordinators, outdoor adventure coaches at Thredbo. A dedicated Talent Evolution Team conducts Talent Mapping across all properties to identify hidden competencies before any external hiring." },
      { p: "The cultural precedent is validated by QC Terme and CitizenM, both premium operators who have demonstrated that digital efficiency and luxury hospitality are structurally compatible, not contradictory." },
      { h: "Implementation Timeline" },
      { p: "The roadmap deploys across five phases over four-plus years. Phase 1 (Months 1–6) establishes tech stack and Hybrid Role frameworks. Phase 2 (Months 7–12) pilots smart check-ins across five flagship locations with simultaneous EVT Academy enrolment. Phase 3 (Months 13–24) scales re-skilling and formalises Hybrid Role contracts. Phase 4 (Year 3) completes portfolio-wide technology rollout. Phase 5 (Year 4+) enters continuous optimisation: annual Talent Mapping refresh, balance calibration between tech efficiency and human connection." },
      { p: "The IRR figure reflects the asymmetry between a modest initial outlay and compounding annual savings against a low hurdle rate; the 2-year payback period is the most operationally meaningful indicator. NPV remains robustly positive under conservative sensitivity variants on savings ramp and revenue growth assumptions." },
      { h: "What I Would Do Differently Today" },
      { html: '<p class="detail__hsub">A September 2026 Retrospective</p>' },
      { p: "Two gaps are clear in retrospect. The DCF assumptions, particularly the staff savings ramp rate and the 40% benchmark staff cost figure, deserved more explicit sourcing and documentation. For a business case aimed at institutional investors, assumption transparency is as important as the NPV figure itself: a well-documented input table makes the model independently verifiable rather than requiring reverse-engineering from outputs." },
      { p: "Second, the implementation plan would benefit from per-phase financial staging, each phase carrying its own projected cost outlay, savings unlocked, and cumulative payback progress. This would demonstrate that EVT can self-fund later phases from earlier-phase savings, making the case for internal financing rather than external capital raise. For an asset-heavy group managing institutional ROE expectations, that distinction matters." },
      { v: { src: "img/EVT Limited 2.png", alt: "EVT Limited Balanced Business Scorecard mapping Financial, Customer, Internal Business, and Innovation & Learning perspectives", narrow: true, caption: "Visual. The EVT Limited Balanced Business Scorecard: objectives and current status across the Financial, Customer, Internal Business, and Innovation & Learning perspectives." } },
      { v: { src: "img/EVT Limited 1.png", alt: "Dual-axis chart comparing EVT Limited and SiteMinder across five benchmarking indicators", narrow: true, caption: "Visual. A dual-axis chart comparing EVT and SiteMinder across five benchmarking indicators (Net Profit Margin, EBITDA Margin, ROE, Asset Turnover, Working Capital/Revenue)." } }
    ]
  },

  artofless: {
    banner: "Editorial Intelligence & Brand Narrative",
    title: "THE ART OF LESS",
    subtitle: "How Restraint Is Redefining Luxury Hospitality",
    descriptor: "Trend forecasting — Luxury hospitality — Market intelligence — 2026",
    pdfs: [{ url: "files/the-art-of-less-slow-luxury-trend-report.pdf", label: "Download PDF" }],
    keywords: [
      "Trend forecasting",
      "Luxury hospitality",
      "Long-form editorial"
    ],
    brands: ["Zannier Hotels", "Bürgenstock Resort", "Castelfalfi", "Le Barn", "Four Seasons", "Aman"],
    blocks: [
      { p: "The most coveted hotel experiences of 2026 share one counterintuitive feature: they actively resist being photographed, reviewed, or optimised. This is not an aesthetic preference. It is a structural market shift… and it is accelerating." },
      { p: "This report argues that Slow Luxury is a strategic orientation built on three operative dimensions — Deliberate Friction, Temporal Exclusivity, and Territorial Rootedness — that, when applied with rigour, produce a more defensible competitive position than any amenity programme or loyalty scheme can offer." },
      { p: "The evidence is structural. Luxury hotels are the only segment posting positive RevPAR growth. Wellness tourism is projected to nearly triple by 2035. The number one motivation for luxury travel in 2026 is rest; not status, not experience accumulation, not destination novelty." },
      { p: "Four properties illustrate each dimension: Zannier Hotels, Bürgenstock Resort, Castelfalfi, and Le Barn. The report also maps the strategic tensions that make this model difficult for boutique operators to adopt, and identifies three forward signals that suggest where the segment is heading in the next three to five years." },
      { p: "The conclusion is direct: the most defensible competitive position in boutique luxury hospitality today is not what you offer. It is what you choose not to offer, not to communicate, and not to optimise." },
      { v: { src: "img/download (3).jpeg", alt: "", maxWidth: 480 } },
      { html: '<p class="detail__cta"><em>Read the full report &rarr; <a href="files/the-art-of-less-slow-luxury-trend-report.pdf" target="_blank" rel="noopener">Open the PDF</a></em></p>' },
      { html: '<p class="detail__cta"><em>Available for brand intelligence commissions and editorial advisory. &rarr; <a href="#contact" data-detail-contact>Contact</a></em></p>' }
    ]
  },

  undresscode: {
    banner: "Editorial Intelligence & Brand Narrative",
    title: "UNDRESS CODE — INSTAGRAM CONTENT AUDIT",
    subtitle: "@undresscode, June–August 2026",
    descriptor: "Social content audit — Fashion & intimates — Brand voice — 2026",
    pdfs: [
      { url: "files/social-content-audit-undresscode.pdf", label: "Download PDF" },
      { url: "files/social-content-audit-presentation-undresscode.pdf", label: "Download slide deck" }
    ],
    keywords: [
      "Content performance analysis",
      "Brand voice",
      "Copy framework",
      "Competitor benchmarking"
    ],
    brands: ["Undress Code", "Love Stories Intimates", "Cou Cou Intimates"],
    blocks: [
      { p: "Undress Code is stocked at Harrods, Galeries Lafayette, and Revolve. It has 187,000 Instagram followers and organic celebrity wear from figures at the scale of Taylor Swift. Its product credibility is not in question." },
      { p: "This audit asks a different question: is the Instagram communication earning the same authority as the distribution and the product already have?" },
      { p: "Sixty days of content reviewed. Five real captions analysed verbatim. Top performer identified at 1,441 likes, and the structural characteristics that produced it mapped into a replicable content logic." },
      { p: "The central finding is not a failure but a frontier. The brand is navigating the transition from instinctive brand-building to intentional brand architecture. Four observations and four immediately implementable proposals address that transition; without additional budget, without changing the visual identity, without asking the brand to be something it is not." },
      { p: "One sentence from the audit that the account is not yet writing, but could:" },
      { html: '<p class="detail__pull">&ldquo;There is a specific kind of confidence that comes from knowing no one else can see what you are wearing. This is what we make for.&rdquo;</p>' },
      { gallery: [
        { src: "img/imm 5.jpeg", alt: "" },
        { src: "img/imm 12.jpeg", alt: "" },
        { src: "img/imm 13.jpeg", alt: "" }
      ] },
      { html: '<p class="detail__cta"><em>Read the full audit &rarr; <a href="files/social-content-audit-presentation-undresscode.pdf" target="_blank" rel="noopener">Open the presentation</a></em></p>' },
      { html: '<p class="detail__cta"><em>Full written report &rarr; <a href="files/social-content-audit-undresscode.pdf" target="_blank" rel="noopener">Open the PDF</a></em></p>' }
    ]
  },

  trustgap: {
    banner: "Editorial Intelligence & Brand Narrative",
    title: "THE TRUST GAP",
    subtitle: "Why the Creator Economy’s Biggest Problem is also its Biggest Opportunity",
    descriptor: "Creator economy — Influencer marketing — Brand strategy — 2026",
    pdfs: [],
    keywords: [
      "Creator economy",
      "Influencer strategy",
      "Editorial column"
    ],
    brands: [],
    blocks: [
      { html: '<p><em>Open Instagram. You already know what is coming.</em></p>' },
      { p: "Before the first post loads, before the algorithm has decided what version of the feed to show you today, you have already activated a filter. You are ready to scroll past the sponsored content, the affiliate links, the product placed casually on a kitchen counter that nobody actually uses. You are not passive. You are defended." },
      { p: "This is the fundamental tension that defines the creator economy in 2026: an audience that is more sophisticated, more sceptical, and more resistant than ever; and a commercial model that still largely operates as if none of that is true." },
      { p: "The brands and agencies that figure out how to close that gap will not just perform better on their next campaign. They will be building the infrastructure of the next decade of digital commerce." },

      { h: "The metric that actually tells you something" },
      { p: "Most conversations about creator performance begin and end with follower count. Occasionally, reach. More rarely, engagement rate: a number that has become so inflated and so easy to game that it has largely lost its diagnostic value." },
      { p: "The metric that actually tells you whether a creator has built something real is comments. Not because comments are inherently more meaningful than other forms of interaction, but because they require a decision. A like is a reflex. A save is private and invisible. A comment is public, deliberate, and effortful. Nobody comments on a piece of content they do not care about. The scroll is too easy, and the alternative is doing nothing." },
      { p: "A comment is a viewer deciding, in the middle of a passive consumption session, to stop and say something out loud. That is an extraordinary thing to make someone do." },
      { p: "Saves come second, and they measure something complementary: private intent. When someone saves a post, they are telling themselves — not the creator, not the algorithm, only themselves — that this content has enough value to return to. You do not save something you will not want again. The save is the quietest signal and, in many ways, the most honest one." },
      { p: "These two metrics together describe an audience that is genuinely present. Everything else is noise." },

      { h: "The creators who have already solved the problem" },
      { p: "Some creators have already built the kind of trust that makes commercial content feel like a natural continuation of their narrative rather than an interruption of it." },

      { floats: [ { src: "img/IMG_9320.jpeg", alt: "@eugbrandstrat", side: "left", caption: "@eugbrandstrat" } ] },
      { html: '<p><strong>@eugbrandstrat</strong> on TikTok is one of the clearest examples of a creator whose format has become genuinely distinctive. His content — strategic and societal analysis, delivered with market evidence rather than opinion alone — follows a structure his audience has learned to expect and seeks out specifically. He is not posting into a generalised feed. He is producing a recurring column that his viewers return to deliberately. The commercial implication is significant: a brand in finance, technology, or education that partners with him is not borrowing his audience. It is accessing an audience that has already been trained to receive complex ideas with openness and critical engagement. That is a rare and undervalued media asset.</p>' },
      { clear: true },

      { floats: [ { src: "img/IMG_9324.jpeg", alt: "@juliatrevino", side: "right", caption: "@juliatrevino" } ] },
      { html: '<p><strong>@juliatrevino</strong> on Instagram and TikTok operates in a different register but solves the same problem from a different angle. Her appeal is not spectacle. It is the radical ordinariness of her daily life: study sessions, training, work, documented without the performance of aspiration that makes so much creator content feel alienating. She is productive and put-together, but effortlessly so, and the effortlessness is the point. Her audience follows her not to be impressed but to feel accompanied. That quality of relationship is extraordinarily valuable to brands that need trust transferred, not attention borrowed.</p>' },
      { clear: true },

      { floats: [
        { src: "img/IMG_9323.jpeg", alt: "@ngc1961", side: "left", caption: "@ngc1961" },
        { src: "img/IMG_9325.jpeg", alt: "@ngc1961", side: "right", caption: "@ngc1961" }
      ] },
      { html: '<p><strong>@ngc1961</strong> on Instagram represents a third model entirely. Her content is brutalist, industrial, almost entirely visual; images so specific and so consistently curated that they are immediately identifiable without a caption, without a tag, without any verbal explanation. She has built a recognisable aesthetic world entirely on the quality of her eye. For brands whose visual identity is their primary asset, a creator like this does not promote a product. She contextualises it, which is a fundamentally different and more powerful commercial gesture.</p>' },
      { clear: true },

      { h: "When the narrative collapses" },
      { p: "Understanding why certain creators succeed makes it easier to understand why others fail — and the failure mode is almost always the same." },
      { html: '<p><strong>@millane</strong> on TikTok is a useful case study, not because her values are wrong, they are hers to hold, but because of what happens when the way personal convictions are framed starts to create distance rather than connection. Her recent content, centred heavily on personal choices presented in ways that portions of her audience have read as implying moral hierarchy, has generated a visible shift in how her community responds to her. The comments section has changed. The temperature of the conversation has, too. This is not about right or wrong. It is about the mechanics of parasocial trust: the moment an audience begins to feel that a creator’s content is primarily in service of the creator’s self-image rather than offering something the viewer can take from it, the relationship changes. And for brands, that shift is a material risk: the audience they negotiated to access is no longer the same audience they are now reaching.</p>' },
      { p: "This is not a judgment on her convictions. It is an observation about the mechanics of trust. When an audience begins to sense that a creator's content is primarily about the creator's self-image rather than about something the viewer can take from it, the relationship shifts from parasocial warmth to managed distance. And for brands, that shift is a material risk. The audience a brand is paying to access is no longer the same audience it began the negotiation with." },

      { h: "The brief is the real problem" },
      { p: "Most creator partnerships fail before they begin. Not because the creator lacks talent, not because the audience is wrong, but because the brief treats the creator as a delivery mechanism rather than as a narrative system." },
      { p: "A brand that arrives with a fixed script is asking a creator to be a face. A creator's commercial value is not their face. It is their voice, their aesthetic, their relationship with an audience that has chosen to trust them specifically. Ask them to abandon that, to read a script that does not sound like them, to post content that their audience will immediately recognise as foreign, and you have not bought access to their community. You have demonstrated to that community that you do not understand their creator. Which is, functionally, a signal that you do not understand them." },
      { floats: [ { src: "img/IMG_9302.jpeg", alt: "@richelle_zh", side: "left", caption: "@richelle_zh" } ] },
      { html: '<p><strong>@richelle_zh</strong> on TikTok has built one of the most commercially effective creator formats precisely because it refuses to feel like commerce. Her content functions as a visual search engine: she tries on clothes for virtually every occasion and event (workdays, weddings, casual Saturdays, formal evenings) so that her audience does not have to. The comparison work is already done. Fit, colourway, sizing across brands and price points: she has done the research, filed it visually, and made it instantly retrievable. She works with multiple brands simultaneously, which counterintuitively reinforces her credibility: when no single partnership is obviously the point, every recommendation reads as genuine. The friction for the consumer is minimal: links are always available, the visual comparison is always thorough, and the result is that her audience is actively chasing the products rather than passively receiving them.</p>' },
      { clear: true },
      { html: '<p><em>That distinction, chasing versus receiving, is everything.</em></p>' },

      { h: "The fashion commentary cohort and what it signals" },
      { p: "There is a niche of creators who are building something that does not yet have a clear commercial template, but should: the fashion commentator as editorial voice." },
      { floats: [ { src: "img/IMG_9304.jpeg", alt: "@veronafarrell_", side: "right", caption: "@veronafarrell_" } ] },
      { html: '<p><strong>@veronafarrell_</strong> on TikTok is the clearest example, our real-life Carrie Bradshaw, for those of us who grew up wanting that column and that life. She writes for Vogue Scandinavia and films the process, sharing trend takes and opinions alongside the ordinary mechanics of her day. What makes her stand out is not the access, though the access is real, but the register: classy and easygoing, always with a touch of humour, never performative. She is a comfort creator inside a fashion commentary niche, which is a rarer combination than it sounds. Her audience comes not to be told what to buy, but to think alongside someone with a formed point of view and genuine industry proximity, which is exactly the quality that Carrie Bradshaw’s readers were always looking for in the column, before they looked for it in a TikTok.</p>' },
      { clear: true },
      { p: "The commercial opportunity for brands here is not a sponsored post. It is an editorial collaboration: a creator like this does not need to mention a product. She needs to be in the world where the product lives, and let her audience draw their own conclusions. That is the direction in which the most sophisticated brand partnerships are moving, and it is not yet mainstream enough to be a cliché." },

      { h: "The gap — and the opportunity" },
      { p: "The creator economy has a trust problem. Audiences are more defended than they have ever been. The default assumption, when encountering content that is visibly commercial, is scepticism; and scepticism is extremely difficult to overcome once it has been activated." },
      { p: "But the trust problem is also a positioning opportunity. The brands and agencies that build systematic methods for translating creator authenticity into commercially effective briefs — not leaving each collaboration to intuition, not arriving with scripts, not confusing reach with relationship — will have a structural advantage over those that do not." },
      { p: "The brief needs to start with the creator's narrative, not the brand's product. The deliverable needs to feel like something the creator would have made anyway, with the product present rather than featured. And the measure of success needs to include comment quality and save rate alongside reach, because an audience that talks back and saves for later is the only audience worth paying for." },
      { p: "The trust gap is real. So is the distance between brands that understand it and brands that do not." },
      { html: '<p><em>That distance is where the next decade of the creator economy will be decided.</em></p>' },
      { html: '<p><em>Letizia Pinca is a brand intelligence analyst and content strategist specialising in premium fashion and lifestyle brands.</em></p>' }
    ]
  }
};
