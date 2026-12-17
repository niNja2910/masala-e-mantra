import React, { useState } from 'react';
import { Clock, Flame, X, Check } from 'lucide-react';
import { ASSETS, DISH_POUCHES, DishPouch } from '../../data/pitchData';
import { SafeImage } from '../SafeImage';
import { SlideShell } from '../SlideShell';

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 01 — OPENING · SELLING THE UNSELLABLE
   ────────────────────────────────────────────────────────────────────────── */
export const Slide01Opening: React.FC<{ onGoToSlide?: (n: number) => void }> = ({ onGoToSlide }) => {
  const teamMembers = [
    '[Group Member 1]',
    '[Group Member 2]',
    '[Group Member 3]',
    '[Group Member 4]',
    '[Group Member 5]',
  ];

  return (
    <SlideShell id="slide-1" theme="dark" className="justify-between">
      {/* Background Split-World Hero Image */}
      <SafeImage
        src={ASSETS.heroSplitMasala}
        alt="Traditional Indian kitchen vs modern shared apartment"
        fallbackTitle="Traditional Indian Kitchen vs Modern Shared Apartment"
        className="absolute inset-0 w-full h-full object-cover opacity-55 anim-kb-slow pointer-events-none"
      />
      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/65 to-[#141210]/90 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-[#141210]/85 pointer-events-none" />

      {/* Slide Top Metadata */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-8 lg:px-12 pt-8">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#E85D04] rotate-45 inline-block shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#F59E0B] font-bold">
            Emami Agrotech Limited · Brand Strategy Pitch
          </span>
        </div>
        <div className="font-mono text-[11px] tracking-wider uppercase text-[#FAF6F0]/80">
          Marketing Management II · IIM Rohtak · Group Project
        </div>
      </header>

      {/* Main Hero Composition */}
      <main className="relative z-10 flex flex-col justify-center items-center text-center px-6 lg:px-14 pt-6 pb-4 my-auto">
        <div className="font-mono text-xs tracking-[0.22em] uppercase text-[#F59E0B] font-bold mb-3">
          Investor Pitch Deck
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-[68px] leading-[0.95] font-extrabold tracking-tight text-white drop-shadow-2xl text-balance">
          MANTRA MASALA
        </h1>
        <div className="mt-2 font-display text-2xl sm:text-3xl lg:text-[32px] font-extrabold tracking-[0.06em] text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#E85D04] to-[#EF4444]">
          SELLING THE UNSELLABLE.
        </div>

        <p className="mt-3 text-base sm:text-xl text-[#FAF6F0]/90 font-medium max-w-2xl leading-snug">
          &ldquo;What if we stopped selling spices and started selling dinner?&rdquo;
        </p>

        {/* Prominent Center Product Showcase */}
        <button
          type="button"
          onClick={() => onGoToSlide?.(4)}
          className="mt-6 relative w-full max-w-[760px] h-[230px] sm:h-[250px] rounded-2xl overflow-hidden border border-[#F59E0B]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#1C1917] group text-left focus-visible:outline-2 focus-visible:outline-[#F59E0B] cursor-pointer"
          title="Inspect the 5 dish-specific pouches on Slide 04"
        >
          <SafeImage
            src={ASSETS.pouchLineup5}
            alt="Mantra Masala Dish-Specific Pouches"
            fallbackTitle="Mantra Masala 5-Pouch Concept Lineup"
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/95 via-black/25 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {DISH_POUCHES.map((pouch) => (
                <span
                  key={pouch.id}
                  style={{ backgroundColor: pouch.badgeBg, color: pouch.badgeText }}
                  className="px-2.5 py-1 rounded font-mono text-[11px] font-bold whitespace-nowrap"
                >
                  {pouch.fullLabel}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#FAF6F0]/80 whitespace-nowrap">
              Proposed Concept Range →
            </span>
          </div>
        </button>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-8 lg:px-12 py-4 border-t border-white/10 bg-[#141210]/90 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#FAF6F0]/80 font-medium">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] font-bold">
            Presented By
          </span>
          <span className="text-white/30" aria-hidden="true">|</span>
          {teamMembers.map((member, idx) => (
            <React.Fragment key={member}>
              <span>{member}</span>
              {idx < teamMembers.length - 1 && (
                <span className="text-white/30" aria-hidden="true">·</span>
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="font-mono text-xs font-bold text-white/60 tabular-nums">01 / 12</div>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 02 — THE MARKET PARADOX
   ────────────────────────────────────────────────────────────────────────── */
export const Slide02MarketParadox: React.FC = () => {
  const competitors = [
    'MDH',
    'Everest',
    'Badshah',
    'Catch',
    'Tata Sampann',
    'ITC',
    'Zoff',
  ];

  const barriers = [
    {
      title: 'Inherited Trust',
      desc: 'Established households already rely on trusted legacy brands.',
      accent: 'text-[#9E1B1B]',
    },
    {
      title: 'Regional Palates',
      desc: 'Deeply rooted regional tastes and family preferences dictate buys.',
      accent: 'text-[#E85D04]',
    },
    {
      title: 'Habitual, Not Experimental',
      desc: 'Masala is a repeat grocery habit, rarely an impulse switch.',
      accent: 'text-[#A16207]',
    },
    {
      title: 'Same Battleground',
      desc: 'Incumbents fight on familiarity, purity, taste, and distribution.',
      accent: 'text-[#1C1917]',
    },
  ];

  return (
    <SlideShell id="slide-2" theme="ivory" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">02 · The Market Paradox</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">Category Diagnosis</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[36px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            India Doesn&apos;t Need Another Masala Brand.{' '}
            <span className="text-[#9E1B1B]">Or Does It?</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-7 my-6">
        {/* Left Column: Saturated Household Battlefield */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#E7E0D6] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#9E1B1B]">
                The Crowded Household Battlefield
              </h2>
              <span className="font-mono text-[11px] font-bold text-[#9E1B1B] whitespace-nowrap">
                HIGH SWITCHING COST
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
              {competitors.map((brand) => (
                <div
                  key={brand}
                  className="py-2.5 px-3 rounded-lg bg-[#FAF6F0] border border-[#E7E0D6] text-center font-extrabold text-sm text-[#1C1917]"
                >
                  {brand}
                </div>
              ))}
              <div className="py-2.5 px-3 rounded-lg bg-[#9E1B1B]/10 border border-[#9E1B1B]/30 text-center font-bold text-xs text-[#9E1B1B] flex items-center justify-center">
                + Regional Brands
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {barriers.map((item) => (
                <div
                  key={item.title}
                  className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]"
                >
                  <div className={`text-xs font-extrabold ${item.accent}`}>{item.title}</div>
                  <p className="text-xs text-[#57534E] mt-1 leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#E7E0D6] text-xs text-[#57534E]">
            Result: Convincing a household to abandon its trusted masala is slow &amp; expensive.
          </div>
        </div>

        {/* Right Column: MM1 Survey Evidence & Key Insight */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="bg-white rounded-2xl p-6 border border-[#E7E0D6] flex-1">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                Earlier MM1 Group Survey
              </h2>
              <span className="font-mono text-xs font-bold text-[#E85D04] tabular-nums">n = 90</span>
            </div>
            <p className="font-mono text-[11px] text-[#78716C] mb-5">
              Primary group survey findings — NOT national market statistics
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] text-center">
                <svg className="w-24 h-24 mx-auto" viewBox="0 0 100 100" aria-label="11.1 percent tried Mantra Masala">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#E7E0D6" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#E85D04"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset="223.3"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    className="font-display font-extrabold text-[18px] fill-[#1C1917] tabular-nums"
                  >
                    11.1%
                  </text>
                </svg>
                <div className="mt-2 text-xs font-bold text-[#1C1917]">Tried Mantra Masala</div>
                <div className="text-[11px] text-[#78716C] tabular-nums">10 of 90 respondents</div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] text-center">
                <svg className="w-24 h-24 mx-auto" viewBox="0 0 100 100" aria-label="4.4 percent main household brand">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#E7E0D6" strokeWidth="10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#9E1B1B"
                    strokeWidth="10"
                    strokeDasharray="251.2"
                    strokeDashoffset="240.1"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    className="font-display font-extrabold text-[18px] fill-[#9E1B1B] tabular-nums"
                  >
                    4.4%
                  </text>
                </svg>
                <div className="mt-2 text-xs font-bold text-[#1C1917]">Main Household Brand</div>
                <div className="text-[11px] text-[#78716C] tabular-nums">4 of 90 respondents</div>
              </div>
            </div>
          </div>

          <div className="bg-[#141210] text-white rounded-2xl p-6 border border-[#F59E0B]/40">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B] font-bold mb-2">
              The Strategic Unlock
            </div>
            <p className="text-[17px] font-bold leading-snug text-[#FAF6F0]">
              &ldquo;We are not trying to replace someone&apos;s mother&apos;s masala. We are trying to become the{' '}
              <span className="text-[#F59E0B]">first masala someone buys for themselves</span>.&rdquo;
            </p>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Source: MM1 Group Primary Survey (n = 90) &amp; Competitive Category Mapping</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">02 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 03 — THE UNTAPPED CUSTOMER
   ────────────────────────────────────────────────────────────────────────── */
export const Slide03UntappedCustomer: React.FC = () => {
  const [activeStep, setActiveStep] = useState(6);

  const journeySteps = [
    {
      step: 1,
      kicker: '01 · ARRIVES LATE',
      title: 'Tired after work',
      desc: 'Wants a decent dinner fast without ordering pricey delivery again.',
      highlight: false,
    },
    {
      step: 2,
      kicker: '02 · FRIDGE CHECK',
      title: 'Eggs & paneer ready',
      desc: 'Already buys basic fresh ingredients regularly.',
      highlight: false,
    },
    {
      step: 3,
      kicker: '03 · OPENS Q-COMM',
      title: '10-minute delivery',
      desc: 'Searches for dinner staples, not spice brands.',
      highlight: false,
    },
    {
      step: 4,
      kicker: '04 · THE FRICTION',
      title: 'Spice confusion',
      desc: 'Doesn’t know which masala to buy or how much to add.',
      highlight: false,
    },
    {
      step: 5,
      kicker: '05 · SOCIAL STAKES',
      title: 'Impress flatmates',
      desc: 'Cooking in a shared flat is social—bland food gets roasted.',
      highlight: false,
    },
    {
      step: 6,
      kicker: '06 · MANTRA WIN',
      title: 'One dish-named pouch',
      desc: 'Turns raw eggs or paneer into a dish worth sharing.',
      highlight: true,
    },
  ];

  return (
    <SlideShell id="slide-3" theme="light" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#E85D04]">03 · The Untapped Customer</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">First-Time Independent Cook</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[36px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            Meet India&apos;s <span className="text-[#E85D04]">Forgotten</span> Food Consumer.
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-7 my-6">
        {/* Left: Persona Photo & Demographics */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="relative rounded-2xl overflow-hidden h-[290px] border border-[#E7E0D6]">
            <SafeImage
              src={ASSETS.personaGurugramCook}
              alt="23-year-old first-job professional in Gurugram kitchen"
              fallbackTitle="23-Year-Old First-Job Professional · Gurugram"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#F59E0B] font-bold">
                Core Persona
              </div>
              <div className="text-lg font-extrabold leading-tight mt-0.5">
                23-Year-Old First-Job Professional · Gurugram
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: 'Age & Geography', value: '18–30 yrs · Tier 1 & Tier 2' },
              { label: 'Living Setup', value: 'Hostels, PGs, Shared Flats' },
              { label: 'Staple Basket', value: 'Eggs, Noodles, Dal, Paneer' },
              { label: 'Category Gap', value: 'Low Spice Confidence' },
            ].map((stat) => (
              <div key={stat.label} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
                <div className="font-mono text-[10px] text-[#9E1B1B] font-bold uppercase">
                  {stat.label}
                </div>
                <div className="text-xs font-bold text-[#1C1917] mt-0.5">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Late-Night Journey & Opportunity */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#E7E0D6] flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                A Tuesday Night at 10:00 PM
              </h2>
              <span className="font-mono text-[11px] text-[#E85D04] font-bold">
                CUSTOMER JOURNEY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {journeySteps.map((item) => {
                const isSelected = activeStep === item.step;
                const isFinalWin = item.highlight;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(item.step)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E85D04] ${
                      isFinalWin
                        ? 'bg-[#9E1B1B] text-white border-[#9E1B1B]'
                        : isSelected
                        ? 'bg-white border-[#E85D04] ring-1 ring-[#E85D04]'
                        : 'bg-white border-[#E7E0D6] hover:border-[#E85D04]/60'
                    }`}
                  >
                    <div
                      className={`font-mono text-[11px] font-bold mb-1 ${
                        isFinalWin
                          ? 'text-[#F59E0B]'
                          : item.step >= 4
                          ? 'text-[#9E1B1B]'
                          : 'text-[#E85D04]'
                      }`}
                    >
                      {item.kicker}
                    </div>
                    <div className={`text-xs font-bold ${isFinalWin ? 'text-white' : 'text-[#1C1917]'}`}>
                      {item.title}
                    </div>
                    <p
                      className={`text-[11px] mt-1 leading-snug ${
                        isFinalWin ? 'text-white/90' : 'text-[#57534E]'
                      }`}
                    >
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#141210] text-white rounded-2xl p-5 border border-[#E85D04]/45">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E85D04] font-bold mb-1">
              The Category White Space
            </div>
            <p className="text-[16px] font-bold leading-snug text-[#FAF6F0]">
              &ldquo;This customer doesn&apos;t have a masala brand loyalty problem.{' '}
              <span className="text-[#F59E0B]">
                He has never entered the category as an independent buyer.
              </span>
              &rdquo;
            </p>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Target Segment: Urban 18–30 Independent Cooks (Tier 1 &amp; Tier 2 Cities)</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">03 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 04 — THE PRODUCT INNOVATION (DISH POUCHES)
   ────────────────────────────────────────────────────────────────────────── */
export const Slide04ProductInnovation: React.FC = () => {
  const [selectedPouch, setSelectedPouch] = useState<DishPouch | null>(null);
  const [packMode, setPackMode] = useState<'trial' | 'box'>('trial');

  const benefits = [
    'No measuring',
    'No guesswork',
    'No leftover spice packets',
    'Zero spice-mix jargon',
    'Repeatable dish experience',
  ];

  return (
    <SlideShell id="slide-4" theme="dark" className="p-8 lg:p-10">
      {/* Ambient backdrop */}
      <SafeImage
        src={ASSETS.pouchLineup5}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-15 blur-sm pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#141210]/95 via-[#141210]/85 to-[#141210] pointer-events-none" />

      <header className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#E85D04]">04 · The Product Innovation</span>
            <span className="text-white/40" aria-hidden="true">/</span>
            <span className="text-[#F59E0B] font-bold">
              Proposed Prototype Concepts · Not Commercial SKUs
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[35px] leading-[1.08] font-extrabold text-white tracking-tight text-balance">
            We Don&apos;t Sell Masala.{' '}
            <span className="text-[#F59E0B]">We Sell a Successful Dinner.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-white/50 shrink-0">MANTRA MASALA</div>
      </header>

      {/* 5 Realistic 3D Pouch Mockups */}
      <main className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 my-6">
        {DISH_POUCHES.map((pouch) => {
          const isSelected = selectedPouch?.id === pouch.id;
          return (
            <button
              key={pouch.id}
              type="button"
              onClick={() => setSelectedPouch(isSelected ? null : pouch)}
              className={`pouch-3d rounded-2xl bg-gradient-to-b ${pouch.gradientClass} p-3.5 flex flex-col justify-between h-[360px] border ${
                isSelected ? 'ring-2 ring-white border-white' : pouch.borderClass
              } relative overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="px-2 py-0.5 rounded bg-[#141210] font-mono text-[9px] font-bold tracking-wider" style={{ color: pouch.accentColor }}>
                  MANTRA
                </span>
                <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#141210] bg-white/85 px-1.5 py-0.5 rounded">
                  <Flame className="w-3 h-3 text-[#9E1B1B]" aria-hidden="true" />
                  {pouch.heatLabel}
                </span>
              </div>

              <div className="my-1.5">
                <div
                  className={`font-display text-[22px] leading-none font-extrabold ${
                    pouch.isLightText ? 'text-white' : 'text-[#141210]'
                  }`}
                >
                  {pouch.nameLine1}
                  <br />
                  {pouch.nameLine2}
                </div>
                <div
                  className={`text-[11px] font-bold mt-1 ${
                    pouch.isLightText ? 'text-white/85' : 'text-[#141210]/85'
                  }`}
                >
                  {pouch.subtitle}
                </div>
              </div>

              <div className="h-24 w-full rounded-xl bg-[#141210]/85 p-2.5 flex flex-col justify-between border border-black/20">
                <div className="text-[10px] font-mono font-bold uppercase" style={{ color: pouch.accentColor }}>
                  One Pouch, One Pan
                </div>
                <div className="grid grid-cols-4 gap-1 text-center text-[9px] text-white/90">
                  {pouch.steps.map((s) => (
                    <div key={s} className="bg-white/10 rounded py-1 px-0.5 truncate">
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`flex items-center justify-between w-full pt-2 border-t ${
                  pouch.isLightText ? 'border-white/20 text-white' : 'border-black/20 text-[#141210]'
                }`}
              >
                <span className="text-[9px] font-mono font-bold">TAP FOR 60s RECIPE</span>
                <div className="w-7 h-7 bg-white p-0.5 rounded flex items-center justify-center">
                  <div className="w-full h-full bg-[#141210] grid grid-cols-3 gap-0.5 p-0.5">
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                    <div />
                    <div className="bg-white" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </main>

      {/* Interactive 60s Recipe Preview Bar when a pouch is clicked */}
      {selectedPouch && (
        <div className="relative z-10 mb-4 rounded-xl bg-[#1C1917] border border-[#F59E0B]/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono uppercase text-[#F59E0B] font-bold">
              <span>{selectedPouch.fullLabel} · 60-Second QR Recipe</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white/80">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {selectedPouch.cookTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-white/70">{selectedPouch.pairing}</span>
            </div>
            <p className="text-sm text-[#FAF6F0] mt-1">{selectedPouch.recipeSummary}</p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPouch(null)}
            className="self-start sm:self-center p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close recipe preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom Architecture & Differentiation */}
      <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPackMode('trial')}
            className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
              packMode === 'trial'
                ? 'bg-white/15 border-[#F59E0B]'
                : 'bg-white/10 border-[#F59E0B]/30 hover:bg-white/15'
            }`}
          >
            <div className="font-display text-2xl font-extrabold text-[#F59E0B] tabular-nums">₹49</div>
            <div className="text-xs font-bold text-white">Trial Pack</div>
            <div className="text-[11px] text-white/75">3 single-cook pouches</div>
          </button>
          <button
            type="button"
            onClick={() => setPackMode('box')}
            className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
              packMode === 'box'
                ? 'bg-[#9E1B1B] border-[#F59E0B]'
                : 'bg-[#9E1B1B]/75 border-[#E85D04]/60 hover:bg-[#9E1B1B]'
            }`}
          >
            <div className="font-display text-2xl font-extrabold text-white tabular-nums">₹199</div>
            <div className="text-xs font-bold text-white">Monthly Flat Box</div>
            <div className="text-[11px] text-white/85">15 single-cook pouches</div>
          </button>
        </div>

        <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-xl p-3.5 flex flex-wrap gap-x-4 gap-y-2 items-center">
          {benefits.map((b, idx) => (
            <span
              key={b}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                idx === benefits.length - 1 ? 'text-[#F59E0B] font-bold' : 'text-[#FAF6F0]/90'
              }`}
            >
              <Check className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
              {b}
            </span>
          ))}
        </div>
      </section>

      <footer className="relative z-10 flex items-center justify-between text-[11px] text-white/55 border-t border-white/10 pt-2.5 mt-4">
        <span>
          Note: Packaging renders and ₹49 / ₹199 SKUs are proposed product concepts, not existing commercial launches. Click any pouch for its 60s recipe.
        </span>
        <span className="font-mono font-bold text-white/80 tabular-nums shrink-0 ml-4">04 / 12</span>
      </footer>
    </SlideShell>
  );
};
