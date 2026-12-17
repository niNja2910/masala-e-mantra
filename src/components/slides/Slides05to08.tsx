import React, { useState } from 'react';
import { AlertTriangle, Sparkles } from 'lucide-react';
import { ASSETS, FLYWHEEL_STEPS } from '../../data/pitchData';
import { SafeImage } from '../SafeImage';
import { SlideShell } from '../SlideShell';

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 05 — THE STRATEGIC BREAKTHROUGH
   ────────────────────────────────────────────────────────────────────────── */
export const Slide05StrategicBreakthrough: React.FC = () => {
  const [selectedErrc, setSelectedErrc] = useState<'Eliminate' | 'Reduce' | 'Raise' | 'Create'>('Create');
  const [focusBrand, setFocusBrand] = useState<'legacy' | 'mantra'>('mantra');

  const comparisons = [
    {
      dim: 'Buyer',
      oldVal: 'Household decision-maker',
      newVal: "Person deciding tonight's meal",
    },
    {
      dim: 'Product',
      oldVal: '100g spice / blended pack',
      newVal: 'Single-cook dish-specific pouch',
    },
    {
      dim: 'Moment',
      oldVal: 'Monthly grocery shopping',
      newVal: 'When eggs, paneer, chicken or noodles enter basket',
    },
    {
      dim: 'Message',
      oldVal: 'Cryogenic grinding & quality',
      newVal: 'How the finished dish will taste',
    },
    {
      dim: 'Loyalty',
      oldVal: 'Family habits & inheritance',
      newVal: 'Shared flat routines & repeat cooking',
    },
  ];

  const errcCards: {
    key: 'Eliminate' | 'Reduce' | 'Raise' | 'Create';
    desc: string;
    cardClass: string;
    titleClass: string;
    bodyClass: string;
  }[] = [
    {
      key: 'Eliminate',
      desc: 'Technical grinding jargon & unnecessary complexity',
      cardClass: 'bg-[#FEF2F2] border-[#FECACA]',
      titleClass: 'text-[#9E1B1B]',
      bodyClass: 'text-[#1C1917]',
    },
    {
      key: 'Reduce',
      desc: 'Choice overload & oversized pack sizes',
      cardClass: 'bg-[#FFF7ED] border-[#FED7AA]',
      titleClass: 'text-[#E85D04]',
      bodyClass: 'text-[#1C1917]',
    },
    {
      key: 'Raise',
      desc: 'Dish clarity, convenience & cooking confidence',
      cardClass: 'bg-[#FEFCE8] border-[#FEF08A]',
      titleClass: 'text-[#A16207]',
      bodyClass: 'text-[#1C1917]',
    },
    {
      key: 'Create',
      desc: 'Single-cook dish pouches & shared-flat boxes',
      cardClass: 'bg-[#141210] border-[#141210]',
      titleClass: 'text-[#F59E0B]',
      bodyClass: 'text-[#FAF6F0]',
    },
  ];

  return (
    <SlideShell id="slide-5" theme="ivory" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">05 · The Strategic Breakthrough</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">Blue Ocean Repositioning</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[35px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            We Don&apos;t Fight the Competition.{' '}
            <span className="text-[#9E1B1B]">We Change the Battlefield.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left: Before vs After Comparison */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-[#E7E0D6] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Strategic Shift: Existing vs. Proposed
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">MODEL TRANSFORMATION</span>
          </div>

          <div className="grid grid-cols-12 text-[11px] font-mono font-bold uppercase pb-2 border-b border-[#E7E0D6]">
            <div className="col-span-3 text-[#78716C]">Dimension</div>
            <div className="col-span-4 text-[#78716C]">Existing Model</div>
            <div className="col-span-5 text-[#9E1B1B]">Proposed Model</div>
          </div>

          <div className="divide-y divide-[#F0EAE1] text-xs flex-1 flex flex-col justify-around">
            {comparisons.map((row) => (
              <div key={row.dim} className="grid grid-cols-12 py-2.5 items-center gap-2">
                <div className="col-span-3 font-bold text-[#1C1917]">{row.dim}</div>
                <div className="col-span-4 text-[#57534E]">{row.oldVal}</div>
                <div className="col-span-5 font-bold text-[#9E1B1B] bg-[#FEF2F2] px-2.5 py-1.5 rounded">
                  {row.newVal}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Blue Ocean ERRC + Perceptual Map */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6]">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Blue Ocean Strategy: ERRC Grid
              </h2>
              <span className="font-mono text-[10px] text-[#E85D04] font-bold">
                VALUE INNOVATION
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {errcCards.map((item) => {
                const active = selectedErrc === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedErrc(item.key)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${item.cardClass} ${
                      active ? 'ring-2 ring-[#E85D04]' : 'opacity-95 hover:opacity-100'
                    }`}
                  >
                    <span className={`font-mono text-[10px] font-bold uppercase ${item.titleClass}`}>
                      {item.key}
                    </span>
                    <p className={`text-[11px] font-semibold mt-0.5 leading-snug ${item.bodyClass}`}>
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6] flex-1 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Qualitative Perceptual Map
              </h2>
              <div className="flex items-center gap-1 p-0.5 bg-[#FAF6F0] rounded-lg border border-[#E7E0D6]">
                <button
                  type="button"
                  onClick={() => setFocusBrand('legacy')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                    focusBrand === 'legacy'
                      ? 'bg-[#1C1917] text-white'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  Legacy Brands
                </button>
                <button
                  type="button"
                  onClick={() => setFocusBrand('mantra')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                    focusBrand === 'mantra'
                      ? 'bg-[#9E1B1B] text-white'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  Mantra White Space
                </button>
              </div>
            </div>

            <svg viewBox="0 0 520 190" className="w-full h-[180px]" aria-label="Qualitative Perceptual Map">
              <rect
                x="260"
                y="15"
                width="240"
                height="80"
                rx="8"
                fill={focusBrand === 'mantra' ? '#FEF2F2' : '#FAF6F0'}
              />
              <line x1="20" y1="95" x2="500" y2="95" stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="260" y1="15" x2="260" y2="175" stroke="#D6D3D1" strokeWidth="1.5" strokeDasharray="4 3" />

              <text x="260" y="12" textAnchor="middle" className="font-mono text-[9px] font-bold fill-[#57534E]">
                EASY FOR FIRST-TIME COOKS
              </text>
              <text x="260" y="186" textAnchor="middle" className="font-mono text-[9px] font-bold fill-[#57534E]">
                REQUIRES COOKING KNOWLEDGE
              </text>
              <text x="24" y="90" textAnchor="start" className="font-mono text-[9px] font-bold fill-[#57534E]">
                SPICE / PROCESS-LED
              </text>
              <text x="496" y="90" textAnchor="end" className="font-mono text-[9px] font-bold fill-[#E85D04]">
                DISH-LED
              </text>

              <circle
                cx="110"
                cy="140"
                r={focusBrand === 'legacy' ? 9 : 6}
                fill={focusBrand === 'legacy' ? '#1C1917' : '#78716C'}
              />
              <text x="110" y="159" textAnchor="middle" className="text-[10px] font-bold fill-[#57534E]">
                MDH / Everest / Catch
              </text>

              <circle
                cx="155"
                cy="122"
                r={focusBrand === 'legacy' ? 9 : 6}
                fill={focusBrand === 'legacy' ? '#1C1917' : '#78716C'}
              />
              <text x="155" y="111" textAnchor="middle" className="text-[10px] font-bold fill-[#57534E]">
                Tata Sampann / ITC / Zoff
              </text>

              <circle cx="405" cy="48" r={focusBrand === 'mantra' ? 15 : 11} fill="#9E1B1B" />
              <circle cx="405" cy="48" r="21" fill="none" stroke="#E85D04" strokeWidth="2" strokeDasharray="3 3" />
              <text x="405" y="81" textAnchor="middle" className="text-[11px] font-extrabold fill-[#9E1B1B]">
                Mantra Dish Pouches
              </text>
            </svg>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Perceptual map reflects strategic positioning judgement, not quantitative survey output.</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">05 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 06 — THE MARKETING ENGINE
   ────────────────────────────────────────────────────────────────────────── */
export const Slide06MarketingEngine: React.FC = () => {
  const [activeFogg, setActiveFogg] = useState<'motivation' | 'ability' | 'prompt'>('prompt');

  const fourPs = [
    {
      num: '01 · Product',
      title: 'Dish-specific, single-cook pouches',
      desc: 'Picture-based 4-step instructions & 60s QR video recipes.',
    },
    {
      num: '02 · Price',
      title: '₹49 Trial Pack · ₹199 Flat Box',
      desc: 'Impulse-friendly entry (3 pouches) into monthly flat habit (15 pouches).',
    },
    {
      num: '03 · Place',
      title: 'Quick-Commerce & Campuses',
      desc: 'Placed beside eggs, paneer, chicken & noodles; night canteens & sampling.',
    },
    {
      num: '04 · Promotion',
      title: '8 PM – Midnight Digital Blitz',
      desc: 'Meme campaigns, night-canteen activations, Receipt Wars, creators & UGC.',
    },
  ];

  const funnelStages = [
    {
      step: '1 · DISCOVERY',
      title: '10 PM Search',
      desc: 'Consumer searches for eggs or paneer on quick-commerce.',
      color: 'text-[#A16207]',
      topBar: 'border-t-4 border-[#F59E0B]',
      dark: false,
    },
    {
      step: '2 · CONSIDERATION',
      title: 'Basket Pairing',
      desc: 'Mantra appears as a complementary dish-pairing prompt.',
      color: 'text-[#E85D04]',
      topBar: 'border-t-4 border-[#E85D04]',
      dark: false,
    },
    {
      step: '3 · FIRST PURCHASE',
      title: '₹49 Trial Add-On',
      desc: 'Zero-friction ₹49 trial pack added to the 10-minute basket.',
      color: 'text-[#DC2626]',
      topBar: 'border-t-4 border-[#DC2626]',
      dark: false,
    },
    {
      step: '4 · FIRST COOK',
      title: 'QR Recipe & Share',
      desc: 'QR opens quick recipe; user cooks with confidence & shares.',
      color: 'text-[#9E1B1B]',
      topBar: 'border-t-4 border-[#9E1B1B]',
      dark: false,
    },
    {
      step: '5 · REPEAT PURCHASE',
      title: '₹199 Flat Box',
      desc: 'Shared-flat 15-pouch box turns first cook into weekly habit.',
      color: 'text-[#F59E0B]',
      topBar: 'border-t-4 border-[#F59E0B]',
      dark: true,
    },
  ];

  return (
    <SlideShell id="slide-6" theme="light" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#E85D04]">06 · The Marketing Engine</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">Go-To-Market &amp; Behavioral Triggering</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[35px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            Be Present at the <span className="text-[#E85D04]">Exact Moment</span> Hunger Strikes.
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <div className="space-y-5 my-6">
        {/* 4Ps Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {fourPs.map((item) => (
            <div key={item.num} className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E7E0D6]">
              <div className="font-mono text-[11px] font-bold text-[#9E1B1B] uppercase mb-1.5">
                {item.num}
              </div>
              <p className="text-xs font-bold text-[#1C1917] leading-snug">{item.title}</p>
              <p className="text-[11px] text-[#57534E] mt-1">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Customer Acquisition Funnel */}
        <section className="bg-white rounded-2xl p-5 border border-[#E7E0D6]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Customer Acquisition &amp; Conversion Funnel
            </h2>
            <span className="font-mono text-[10px] font-bold text-[#9E1B1B]">
              PEAK TARGETING: 8 PM – MIDNIGHT
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {funnelStages.map((stage) => (
              <div
                key={stage.step}
                className={`p-3.5 rounded-xl border border-[#E7E0D6] ${stage.topBar} ${
                  stage.dark ? 'bg-[#141210] text-white border-[#141210]' : 'bg-[#FAF6F0]'
                }`}
              >
                <div className={`font-mono text-[10px] font-bold ${stage.color}`}>{stage.step}</div>
                <div className={`text-xs font-extrabold mt-1 ${stage.dark ? 'text-white' : 'text-[#1C1917]'}`}>
                  {stage.title}
                </div>
                <p className={`text-[11px] mt-1 ${stage.dark ? 'text-white/75' : 'text-[#57534E]'}`}>
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Fogg Behavior Model */}
        <section className="bg-[#141210] text-white rounded-2xl p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-3 pl-2">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold">
              Behavioral Engine
            </div>
            <div className="text-base font-extrabold mt-0.5">Fogg Behavior Model</div>
            <div className="text-[11px] text-white/65">B = Motivation × Ability × Prompt</div>
          </div>

          {[
            {
              id: 'motivation' as const,
              label: 'Motivation',
              text: 'Late-night hunger & humorous meme campaigns',
              color: 'text-[#F59E0B]',
            },
            {
              id: 'ability' as const,
              label: 'Ability',
              text: 'Single-cook pouch & 4-step picture instructions',
              color: 'text-[#E85D04]',
            },
            {
              id: 'prompt' as const,
              label: 'Prompt',
              text: 'Ingredient-based quick-commerce basket placement',
              color: 'text-[#EF4444]',
            },
          ].map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveFogg(pillar.id)}
              className={`lg:col-span-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                activeFogg === pillar.id
                  ? 'bg-white/15 border-[#F59E0B]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className={`font-mono text-[10px] font-bold uppercase ${pillar.color}`}>
                {pillar.label}
              </div>
              <div className="text-xs font-semibold mt-0.5 text-[#FAF6F0]">{pillar.text}</div>
            </button>
          ))}
        </section>
      </div>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-2.5">
        <span>Acquisition, product experience, and retention operate as one integrated system.</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">06 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 07 — VIRAL CAMPAIGN · SWAAD FOLLOWS
   ────────────────────────────────────────────────────────────────────────── */
export const Slide07ViralCampaign: React.FC = () => {
  const [selectedConcept, setSelectedConcept] = useState<string>('podcast');

  const concepts = [
    {
      id: 'podcast',
      image: ASSETS.campaignPodcastFrame,
      alt: 'Mock podcast ad frame',
      badge: 'CONCEPT 01 · SWAAD FOLLOWS',
      badgeColor: 'text-[#F59E0B] border-[#F59E0B]/40',
      title: 'The Mock Podcast',
      quote: '"Swaad. Flatmates follow my brother."',
      body: (
        <>
          Host asks: <span className="text-[#F59E0B] font-semibold">&ldquo;Paisa ya swaad?&rdquo;</span>
          <br />
          Response:{' '}
          <span className="text-white font-bold">&ldquo;Swaad. Flatmates follow my brother.&rdquo;</span>{' '}
          Friends walk in holding steaming plates.
        </>
      ),
      hook: 'HOOK: Social flex & flatmate validation',
      formatNote: '15s / 30s Reels & YouTube Shorts format · Designed for shareable flatmate group chats.',
    },
    {
      id: 'courtroom',
      image: ASSETS.campaignCourtroomFrame,
      alt: 'Felony blandness courtroom frame',
      badge: 'CONCEPT 02 · KUCH TOH DAAL',
      badgeColor: 'text-[#E85D04] border-[#E85D04]/40',
      title: 'The Blandness Trial',
      quote: '"Charges: felony blandness."',
      body: (
        <>
          A flatmate tastes a pale, bland omelette. Dramatic courtroom freeze-frame:{' '}
          <span className="text-[#E85D04] font-semibold">&ldquo;Charges: felony blandness.&rdquo;</span>{' '}
          Mantra pouch drops in as the verdict.
        </>
      ),
      hook: 'HOOK: Relatable hostel/PG roast humor',
      formatNote: 'High-retention comedy sketch targeting college hostels & PG kitchens.',
    },
    {
      id: 'receipt',
      image: ASSETS.campaignReceiptFrame,
      alt: 'Receipt Wars comparison',
      badge: 'CONCEPT 03 · RECEIPT WARS',
      badgeColor: 'text-[#EF4444] border-[#EF4444]/40',
      title: 'Delivery vs. Homemade',
      quote: '"Difference rakh le, bhai."',
      body: (
        <>
          A pricey food-delivery bill sits beside the exact same dish cooked at home. Side-by-side receipt
          comparison. Closing line:{' '}
          <span className="text-[#F59E0B] font-bold">&ldquo;Difference rakh le, bhai.&rdquo;</span>
        </>
      ),
      hook: 'HOOK: Financial smarts + UGC challenge',
      formatNote: 'Participatory UGC format encouraging flatmates to post their homemade savings.',
    },
  ];

  const logicPoints = [
    'Breaks mother-and-kitchen cliché',
    'Humor & cultural relevance',
    'Audience UGC participation',
    'Memorable dish names',
    'Turns spice into social banter',
  ];

  const active = concepts.find((c) => c.id === selectedConcept) || concepts[0];

  return (
    <SlideShell id="slide-7" theme="dark" className="p-8 lg:p-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">07 · The Viral Campaign</span>
            <span className="text-white/40" aria-hidden="true">/</span>
            <span className="text-[#F59E0B] font-bold">
              Campaign: &ldquo;SWAD FOLLOWS MY BROTHER&rdquo; · &ldquo;Bhai, kuch toh daal.&rdquo;
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[35px] leading-[1.08] font-extrabold text-white tracking-tight text-balance">
            From a Masala Packet to a <span className="text-[#F59E0B]">Cultural Conversation.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-white/50 shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-5 my-5">
        {concepts.map((concept) => {
          const isSelected = concept.id === selectedConcept;
          return (
            <button
              key={concept.id}
              type="button"
              onClick={() => setSelectedConcept(concept.id)}
              className={`bg-[#1C1917] rounded-2xl overflow-hidden border text-left transition-all flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B] ${
                isSelected ? 'border-[#F59E0B] ring-1 ring-[#F59E0B]/60' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <div className="relative h-[190px] w-full overflow-hidden">
                <SafeImage
                  src={concept.image}
                  alt={concept.alt}
                  fallbackTitle={concept.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-transparent to-black/35" />
                <div
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded bg-[#141210]/90 border font-mono text-[10px] font-bold ${concept.badgeColor}`}
                >
                  {concept.badge}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between w-full">
                <div>
                  <h3 className="text-sm font-extrabold text-white">{concept.title}</h3>
                  <p className="text-xs text-[#D6D3D1] mt-1.5 leading-relaxed">{concept.body}</p>
                </div>
                <div className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] text-white/55">
                  {concept.hook}
                </div>
              </div>
            </button>
          );
        })}
      </main>

      <div className="mb-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#FAF6F0]/85">
        <span className="inline-flex items-center gap-2 font-semibold text-[#F59E0B]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Selected Concept Focus: {active.title}
        </span>
        <span className="text-[#D6D3D1]">{active.formatNote}</span>
      </div>

      {/* Strategic Logic + Execution Caveat */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-xl p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-2">
            Strategic Logic
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] font-medium text-[#FAF6F0]/90">
            {logicPoints.map((pt, i) => (
              <React.Fragment key={pt}>
                <span>{pt}</span>
                {i < logicPoints.length - 1 && (
                  <span className="text-white/30" aria-hidden="true">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#9E1B1B]/25 border border-[#EF4444]/50 rounded-xl p-3.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#FCA5A5] font-bold mb-1 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Campaign Execution Consideration
          </div>
          <p className="text-[11px] text-[#FAF6F0]/90 leading-snug">
            Launch <span className="font-bold text-white">after the 2027 UP election</span> as the original viral
            phrase has political associations and prior use. Deploy an{' '}
            <span className="font-bold text-white">original Mantra character</span>; secure a paid contract before
            using Ravi Kishan&apos;s face or voice.
          </p>
        </div>
      </section>

      <footer className="flex items-center justify-between text-[11px] text-white/50 border-t border-white/10 pt-2.5 mt-3">
        <span>Creative Direction: Meme-native social video + creator/UGC amplification</span>
        <span className="font-mono font-bold text-white/80 tabular-nums">07 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 08 — DISTRIBUTION & RETENTION FLYWHEEL
   ────────────────────────────────────────────────────────────────────────── */
export const Slide08Flywheel: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<number>(5);
  const activeStep = FLYWHEEL_STEPS.find((s) => s.id === selectedStepId) || FLYWHEEL_STEPS[0];

  const retentionItems = [
    'QR Recipe Links',
    '15-Pouch Monthly Flat Box',
    'Split-the-Bill Card',
    'Opt-In Reminders',
    'Shareable Dish Photos & Family Feedback',
  ];

  return (
    <SlideShell id="slide-8" theme="ivory" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">08 · Distribution &amp; Retention Flywheel</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">Habit &amp; Ecosystem Loop</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            One Trial. One Good Dinner.{' '}
            <span className="text-[#9E1B1B]">A Flat Full of Repeat Customers.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left: Circular 8-Step Interactive Flywheel */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-[#E7E0D6] flex flex-col items-center justify-between">
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#9E1B1B] font-bold mb-1">
            The Repeat-Habit Flywheel (Click any stage)
          </div>

          <svg viewBox="0 0 460 400" className="w-full max-h-[340px]" aria-label="8-Step Habit Flywheel Diagram">
            <circle
              cx="230"
              cy="200"
              r="142"
              fill="none"
              stroke="#E85D04"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              className="anim-spin-slow"
            />
            <circle cx="230" cy="200" r="56" fill="#141210" />
            <text x="230" y="195" textAnchor="middle" className="font-display text-[13px] font-extrabold fill-[#F59E0B]">
              HABIT
            </text>
            <text x="230" y="212" textAnchor="middle" className="font-display text-[13px] font-extrabold fill-white">
              FLYWHEEL
            </text>

            {FLYWHEEL_STEPS.map((node) => {
              const isSelected = node.id === selectedStepId;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedStepId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedStepId(node.id);
                    }
                  }}
                >
                  <rect
                    x={node.rect.x}
                    y={node.rect.y}
                    width={node.rect.width}
                    height={node.rect.height}
                    rx="8"
                    fill={isSelected ? '#141210' : node.rect.fill}
                    stroke={isSelected ? '#F59E0B' : node.rect.stroke || 'none'}
                    strokeWidth={isSelected ? 2.5 : node.rect.stroke ? 1.5 : 0}
                  />
                  <text
                    x={node.rect.x + node.rect.width / 2}
                    y={node.rect.y + 22}
                    textAnchor="middle"
                    fill={isSelected ? '#F59E0B' : node.rect.textFill}
                    className="text-[11px] font-bold pointer-events-none"
                  >
                    {node.title}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="w-full mt-2 p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] text-xs">
            <span className="font-mono font-bold text-[#9E1B1B] uppercase">{activeStep.title}:</span>{' '}
            <span className="text-[#1C1917]">{activeStep.detail}</span>
          </div>
        </div>

        {/* Right: Channels, Retention & Ecosystem Synergy */}
        <div className="lg:col-span-6 flex flex-col gap-3.5 justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6]">
              <div className="font-mono text-[10px] font-bold text-[#E85D04] uppercase mb-1">
                Channel 1
              </div>
              <div className="text-sm font-extrabold text-[#1C1917] mb-2">Quick Commerce</div>
              <ul className="text-[11.5px] text-[#57534E] space-y-1.5">
                <li>• Ingredient-search ads</li>
                <li>• Complementary basket placement</li>
                <li>• 8 PM–Midnight targeting</li>
                <li>• Trial-to-Box conversion</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6]">
              <div className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase mb-1">
                Channel 2
              </div>
              <div className="text-sm font-extrabold text-[#1C1917] mb-2">
                Campus &amp; Night Canteens
              </div>
              <ul className="text-[11.5px] text-[#57534E] space-y-1.5">
                <li>• Student &amp; young-pro sampling</li>
                <li>• Live prep demonstrations</li>
                <li>• Paid ₹49 trial purchases</li>
                <li>• Organic flatmate referrals</li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6]">
            <div className="font-mono text-[10px] font-bold text-[#1C1917] uppercase mb-2">
              Built-In Retention Mechanisms
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-semibold text-[#1C1917]">
              {retentionItems.map((item, idx) => (
                <React.Fragment key={item}>
                  <span>{item}</span>
                  {idx < retentionItems.length - 1 && (
                    <span className="text-[#78716C]" aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="bg-[#141210] text-white rounded-2xl p-4 border border-[#F59E0B]/40">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-1">
              Emami Ecosystem Synergy
            </div>
            <p className="text-xs text-[#FAF6F0]/90 leading-relaxed">
              Test a targeted promotional insert inside{' '}
              <span className="font-bold text-white">The Man Company</span> D2C parcels (overlapping urban
              young-male demographic), structured strictly on{' '}
              <span className="font-bold text-[#F59E0B]">arm&apos;s-length commercial terms</span>.
            </p>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Goal: Compound repeat-purchase habit rather than relying on one-time trial spikes.</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">08 / 12</span>
      </footer>
    </SlideShell>
  );
};
