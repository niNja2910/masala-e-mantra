import React, { useState } from 'react';
import { ASSETS, DISH_POUCHES } from '../../data/pitchData';
import { SafeImage } from '../SafeImage';
import { SlideShell } from '../SlideShell';

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 09 — THE FINANCIAL CASE
   ────────────────────────────────────────────────────────────────────────── */
export const Slide09FinancialCase: React.FC = () => {
  const [selectedLtvCase, setSelectedLtvCase] = useState<'low' | 'base' | 'high'>('base');
  const [pilotScenario, setPilotScenario] = useState<'ads' | 'canteen'>('canteen');

  const ltvCases = [
    { id: 'low' as const, label: 'Low', repeat: '15%', boxes: 3, value: '₹40', ratio: '0.8x', ratioColor: 'text-[#9E1B1B]' },
    { id: 'base' as const, label: 'Base', repeat: '30%', boxes: 4, value: '₹82', ratio: '1.6x', ratioColor: 'text-[#E85D04]' },
    { id: 'high' as const, label: 'High', repeat: '40%', boxes: 6, value: '₹148', ratio: '3.0x', ratioColor: 'text-[#15803D]' },
  ];

  const budgetItems = [
    { label: 'Quick-Comm Ads', amount: '₹15L', pct: 43, color: 'bg-[#9E1B1B]' },
    { label: 'Creators & Content', amount: '₹8L', pct: 23, color: 'bg-[#E85D04]' },
    { label: 'Packaging & Plates', amount: '₹5L', pct: 14, color: 'bg-[#F59E0B]' },
    { label: 'Campus & Canteens', amount: '₹4L', pct: 11, color: 'bg-[#A16207]' },
    { label: 'Listing Fees', amount: '₹2L', pct: 6, color: 'bg-[#78716C]' },
    { label: 'Primary Research', amount: '₹1L', pct: 3, color: 'bg-[#57534E]' },
  ];

  return (
    <SlideShell id="slide-9" theme="light" className="p-8 lg:p-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">09 · The Financial Case</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#9E1B1B] font-bold">Modelled Pilot Assumptions · Not Actuals</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            An Affordable Trial. <span className="text-[#9E1B1B]">A Measurable Business.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 my-5">
        {/* 1. Unit Economics (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-4 border border-[#E7E0D6]">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Unit Economics
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">PER PACK</span>
          </div>
          <table className="w-full text-[11.5px] tabular-nums">
            <thead>
              <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[10px]">
                <th className="text-left py-1.5">Metric</th>
                <th className="text-right py-1.5">₹49 Trial</th>
                <th className="text-right py-1.5">₹199 Box</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAE1]">
              <tr>
                <td className="py-1.5 font-medium">Selling Price</td>
                <td className="text-right font-mono">₹49.00</td>
                <td className="text-right font-mono">₹199.00</td>
              </tr>
              <tr>
                <td className="py-1.5 font-medium">Net Rev (after 5% GST)</td>
                <td className="text-right font-mono font-bold">₹46.70</td>
                <td className="text-right font-mono font-bold">₹189.50</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Platform Fee</td>
                <td className="text-right font-mono text-[#57534E]">₹14.70</td>
                <td className="text-right font-mono text-[#57534E]">₹59.70</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Spice Blend Cost</td>
                <td className="text-right font-mono text-[#57534E]">₹8.40</td>
                <td className="text-right font-mono text-[#57534E]">₹42.00</td>
              </tr>
              <tr>
                <td className="py-1.5 text-[#57534E]">Pouches, Box &amp; Filling</td>
                <td className="text-right font-mono text-[#57534E]">₹8.00</td>
                <td className="text-right font-mono text-[#57534E]">₹32.50</td>
              </tr>
              <tr className="bg-[#FEF2F2] font-extrabold text-[#9E1B1B]">
                <td className="py-2 pl-2 rounded-l">Contribution (pre-mktg)</td>
                <td className="text-right font-mono">₹15.60</td>
                <td className="text-right font-mono pr-2 rounded-r">₹55.30</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2. 6-Month Pilot Budget (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 border border-[#E7E0D6] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                6-Mo Pilot Budget
              </h2>
              <span className="font-mono text-[10px] text-[#E85D04] font-bold tabular-nums">₹35L</span>
            </div>
            <div className="space-y-1.5 text-[11px] tabular-nums">
              {budgetItems.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between">
                    <span>{item.label}</span>
                    <span className="font-mono font-bold">{item.amount}</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#F0EAE1] rounded-full mt-0.5">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-[#E7E0D6]">
            <div className="flex items-center justify-between tabular-nums">
              <span className="text-xs font-extrabold text-[#1C1917]">TOTAL</span>
              <span className="font-mono text-sm font-extrabold text-[#9E1B1B]">₹35 Lakh*</span>
            </div>
            <div className="text-[10px] text-[#78716C] mt-0.5">*Excludes celebrity endorsement fees</div>
          </div>
        </div>

        {/* 3. Customer Value vs ₹50 CAC (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-4 border border-[#E7E0D6] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                1-Yr Value vs. ₹50 CAC
              </h2>
              <span className="font-mono text-[10px] text-[#78716C]">LTV / CAC</span>
            </div>
            <table className="w-full text-[11px] tabular-nums">
              <thead>
                <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[9.5px]">
                  <th className="text-left py-1">Case</th>
                  <th className="text-right py-1">Repeat</th>
                  <th className="text-right py-1">Boxes</th>
                  <th className="text-right py-1">Value</th>
                  <th className="text-right py-1">Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                {ltvCases.map((c) => {
                  const active = selectedLtvCase === c.id;
                  return (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedLtvCase(c.id)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-[#FFF7ED] font-bold' : 'hover:bg-[#FAF6F0]'
                      }`}
                    >
                      <td className={`py-1.5 font-bold ${active ? 'text-[#E85D04]' : 'text-[#1C1917]'}`}>
                        {c.label}
                      </td>
                      <td className="text-right font-mono">{c.repeat}</td>
                      <td className="text-right font-mono">{c.boxes}</td>
                      <td className="text-right font-mono">{c.value}</td>
                      <td className={`text-right font-mono font-extrabold ${c.ratioColor}`}>{c.ratio}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-2 pt-2 border-t border-[#E7E0D6]">
            <div className="text-[10px] font-mono text-[#78716C] mb-1.5">
              VALUE VS ₹50 ACQUISITION COST
            </div>
            <div className="space-y-1.5 tabular-nums">
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-9 font-mono">CAC</span>
                <div className="h-2.5 bg-[#1C1917] rounded" style={{ width: '34%' }} />
                <span className="font-mono">₹50</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-9 font-mono">Base</span>
                <div className="h-2.5 bg-[#E85D04] rounded" style={{ width: '55%' }} />
                <span className="font-mono font-bold">₹82</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="w-9 font-mono">High</span>
                <div className="h-2.5 bg-[#15803D] rounded" style={{ width: '92%' }} />
                <span className="font-mono font-bold">₹148</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Pilot Outcomes & Break-Even Chart (12 cols) */}
        <div className="lg:col-span-12 bg-[#FAF6F0] rounded-2xl p-4 border border-[#E7E0D6] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                6-Month Pilot Outcomes vs. ₹35L Budget
              </h2>
              <span className="font-mono text-[10px] font-bold text-[#9E1B1B] tabular-nums">
                BREAK-EVEN: ~43,000 CUSTOMERS
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs bg-white rounded-xl overflow-hidden border border-[#E7E0D6] tabular-nums">
                <thead>
                  <tr className="bg-[#1C1917] text-white font-mono text-[10px]">
                    <th className="text-left py-2 px-3">Pilot Scenario</th>
                    <th className="text-right py-2 px-3">Customers</th>
                    <th className="text-right py-2 px-3">Rev (after GST)</th>
                    <th className="text-right py-2 px-3">Contribution</th>
                    <th className="text-right py-2 px-3">vs ₹35L Budget</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EAE1]">
                  <tr
                    onClick={() => setPilotScenario('ads')}
                    className={`cursor-pointer transition-colors ${
                      pilotScenario === 'ads' ? 'bg-[#FFF7ED]' : ''
                    }`}
                  >
                    <td className="py-2 px-3 font-semibold">Advertising Only</td>
                    <td className="text-right px-3 font-mono">30,000</td>
                    <td className="text-right px-3 font-mono">₹82 lakh</td>
                    <td className="text-right px-3 font-mono">₹25 lakh</td>
                    <td className="text-right px-3 font-mono font-bold text-[#9E1B1B]">₹10 lakh short</td>
                  </tr>
                  <tr
                    onClick={() => setPilotScenario('canteen')}
                    className={`cursor-pointer transition-colors ${
                      pilotScenario === 'canteen' ? 'bg-[#F0FDF4]' : ''
                    }`}
                  >
                    <td className="py-2 px-3 font-extrabold text-[#15803D]">
                      With Canteen &amp; Earned Reach
                    </td>
                    <td className="text-right px-3 font-mono font-bold">50,000</td>
                    <td className="text-right px-3 font-mono font-bold">₹137 lakh</td>
                    <td className="text-right px-3 font-mono font-bold">₹41 lakh</td>
                    <td className="text-right px-3 font-mono font-extrabold text-[#15803D]">
                      ₹6 lakh ahead
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-xl p-3 border border-[#E7E0D6]">
            <div className="font-mono text-[10px] font-bold text-[#78716C] mb-1">
              CONTRIBUTION VS. ₹35L BUDGET BREAK-EVEN
            </div>
            <svg viewBox="0 0 380 95" className="w-full h-[85px]" aria-label="Contribution vs 35 Lakh Budget Break-Even Chart">
              <line x1="20" y1="30" x2="360" y2="30" stroke="#9E1B1B" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="358" y="25" textAnchor="end" className="font-mono text-[9px] font-bold fill-[#9E1B1B]">
                ₹35L Budget (~43k cust)
              </text>
              <rect
                x="35"
                y="45"
                width="110"
                height="24"
                rx="4"
                fill="#E85D04"
                opacity={pilotScenario === 'ads' ? 1 : 0.72}
              />
              <text x="90" y="61" textAnchor="middle" className="font-mono text-[10px] font-bold fill-white">
                Ads: ₹25L
              </text>
              <rect
                x="175"
                y="18"
                width="150"
                height="51"
                rx="4"
                fill="#15803D"
                opacity={pilotScenario === 'canteen' ? 1 : 0.75}
              />
              <text x="250" y="48" textAnchor="middle" className="font-mono text-[10px] font-bold fill-white">
                Canteen+Earned: ₹41L
              </text>
              <line x1="20" y1="74" x2="360" y2="74" stroke="#D6D3D1" strokeWidth="1" />
              <text x="90" y="88" textAnchor="middle" className="font-mono text-[9px] fill-[#57534E]">
                30,000 Cust
              </text>
              <text x="250" y="88" textAnchor="middle" className="font-mono text-[9px] fill-[#15803D] font-bold">
                50,000 Cust
              </text>
            </svg>
          </div>
        </div>
      </main>

      <footer className="bg-[#141210] text-[#FAF6F0]/85 rounded-xl px-4 py-2.5 flex items-center justify-between text-[10.5px]">
        <span>
          <strong className="text-[#F59E0B]">CAVEATS:</strong> Modelled assumptions &amp; pilot hypothesis —
          not actual sales or validated performance. 1-yr customer value is before repeat marketing &amp; fixed
          overheads; base-case LTV/CAC is 1.6x.
        </span>
        <span className="font-mono font-bold text-white ml-4 tabular-nums shrink-0">09 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 10 — THE VALIDATION PLAN
   ────────────────────────────────────────────────────────────────────────── */
export const Slide10ValidationPlan: React.FC = () => {
  const [activeGate, setActiveGate] = useState<number>(4);

  const gates = [
    { id: 1, title: 'RESEARCH', color: 'text-[#E85D04]', dark: false },
    { id: 2, title: 'PROTOTYPE', color: 'text-[#E85D04]', dark: false },
    { id: 3, title: 'TASTE TEST', color: 'text-[#E85D04]', dark: false },
    { id: 4, title: 'PAID TRIAL', color: 'text-[#9E1B1B]', dark: false },
    { id: 5, title: 'RETENTION TEST', color: 'text-[#9E1B1B]', dark: false },
    { id: 6, title: 'SCALE / STOP', color: 'text-[#F59E0B]', dark: true },
  ];

  const researchPlan = [
    {
      gate: 1,
      activity: 'Qualitative Interviews',
      sample: '12–15 participants',
      sampleColor: 'text-[#E85D04]',
      criterion: 'At least 8 describe their cooking needs by dish',
    },
    {
      gate: 3,
      activity: 'Blind Taste Test',
      sample: '30 participants',
      sampleColor: 'text-[#E85D04]',
      criterion: 'Mantra chosen at least as often as each competitor',
    },
    {
      gate: 2,
      activity: 'Advertisement Test',
      sample: '60 per ad version',
      sampleColor: 'text-[#E85D04]',
      criterion: 'Meme ad beats plain ad by 20 percentage points',
    },
    {
      gate: 4,
      activity: 'Paid Stall Test',
      sample: '100 visitors',
      sampleColor: 'text-[#9E1B1B]',
      criterion: 'At least 20% purchase at ₹49',
    },
    {
      gate: 5,
      activity: 'Day-10 Follow-Up',
      sample: 'All buyers',
      sampleColor: 'text-[#9E1B1B]',
      criterion: '60% cooked at least once; 25% rebought',
    },
  ];

  const thresholds = [
    { value: '20%', label: 'Min Paid-Stall Conversion', color: 'text-[#9E1B1B]' },
    { value: '60%', label: 'Min First-Cook Rate', color: 'text-[#E85D04]' },
    { value: '25%', label: 'Day-10 Repurchase Target', color: 'text-[#1C1917]' },
    { value: '≥20%', label: '30-Day Repeat Before Next Stage', color: 'text-[#15803D]' },
  ];

  return (
    <SlideShell id="slide-10" theme="ivory" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#E85D04]">10 · The Validation Plan</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#E85D04] font-bold">
              Research Designed · Fieldwork &amp; Results Pending
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            We Don&apos;t Ask Whether People Like It.{' '}
            <span className="text-[#9E1B1B]">We Test Whether They Buy It.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      {/* Stage-Gate Pipeline */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 my-5">
        {gates.map((g) => {
          const isSelected = activeGate === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGate(g.id)}
              className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                g.dark
                  ? 'bg-[#141210] text-white border-[#141210]'
                  : isSelected
                  ? 'bg-white border-[#9E1B1B] ring-1 ring-[#9E1B1B]'
                  : 'bg-white border-[#E7E0D6] hover:border-[#E85D04]'
              }`}
            >
              <div className={`font-mono text-[10px] font-bold ${g.color}`}>GATE 0{g.id}</div>
              <div className="text-xs font-extrabold mt-0.5">{g.title}</div>
            </button>
          );
        })}
      </section>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-5">
        {/* Research Table */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-5 border border-[#E7E0D6]">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
              Proposed Primary Research Plan
            </h2>
            <span className="font-mono text-[10px] text-[#78716C]">NO FABRICATED OUTCOMES</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs tabular-nums">
              <thead>
                <tr className="border-b border-[#E7E0D6] text-[#78716C] font-mono text-[10px] uppercase">
                  <th className="text-left py-2">Research Activity</th>
                  <th className="text-left py-2">Sample Size</th>
                  <th className="text-left py-2">Predefined Success Criterion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                {researchPlan.map((row) => (
                  <tr
                    key={row.activity}
                    onClick={() => setActiveGate(row.gate)}
                    className={`cursor-pointer transition-colors ${
                      activeGate === row.gate ? 'bg-[#FFF7ED]' : 'hover:bg-[#FAF6F0]'
                    }`}
                  >
                    <td className="py-3 font-bold text-[#1C1917]">{row.activity}</td>
                    <td className={`py-3 font-mono font-bold ${row.sampleColor}`}>{row.sample}</td>
                    <td className="py-3 text-[#57534E]">{row.criterion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Critical Thresholds + Pivot Rule */}
        <div className="lg:col-span-4 flex flex-col gap-3.5 justify-between">
          <div className="bg-white rounded-2xl p-4 border border-[#E7E0D6]">
            <div className="font-mono text-[10px] font-bold text-[#9E1B1B] uppercase mb-2.5">
              Critical Go/No-Go Thresholds
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {thresholds.map((t) => (
                <div key={t.label} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
                  <div className={`font-display text-2xl font-extrabold tabular-nums ${t.color}`}>
                    {t.value}
                  </div>
                  <div className="text-[11px] font-bold text-[#1C1917] leading-snug mt-0.5">
                    {t.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#141210] text-white rounded-2xl p-4 border border-[#F59E0B]/40">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-bold mb-1">
              Built-In Contingency Rule
            </div>
            <p className="text-xs text-[#FAF6F0]/90 leading-relaxed">
              If blind taste testing fails, Mantra will{' '}
              <span className="font-bold text-white">drop aroma-superiority claims</span> and compete strictly
              on <span className="font-bold text-[#F59E0B]">dish-led convenience</span>.
            </p>
          </div>
        </div>
      </main>

      <footer className="flex items-center justify-between text-[11px] text-[#78716C] border-t border-[#E7E0D6] pt-3">
        <span>Status: Primary research plan designed; fieldwork and validation results are pending.</span>
        <span className="font-mono font-bold text-[#1C1917] tabular-nums">10 / 12</span>
      </footer>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 11 — THE INVESTMENT THESIS
   ────────────────────────────────────────────────────────────────────────── */
export const Slide11InvestmentThesis: React.FC = () => {
  const pillars = [
    {
      num: '01',
      badge: 'bg-[#9E1B1B] text-white',
      titleColor: 'text-[#9E1B1B]',
      title: 'White-Space Opportunity',
      desc: 'Target young urban consumers (18–30) who have not yet established masala brand loyalty.',
    },
    {
      num: '02',
      badge: 'bg-[#E85D04] text-white',
      titleColor: 'text-[#E85D04]',
      title: 'Product Differentiation',
      desc: 'A dish-led, single-cook pouch format rather than another conventional 100g spice pack.',
    },
    {
      num: '03',
      badge: 'bg-[#EAB308] text-[#141210]',
      titleColor: 'text-[#A16207]',
      title: 'Low-Friction Acquisition',
      desc: 'Ingredient-based quick-commerce basket placements and targeted campus sampling.',
    },
    {
      num: '04',
      badge: 'bg-[#15803D] text-white',
      titleColor: 'text-[#15803D]',
      title: 'Built-In Retention',
      desc: 'Shared-flat routines, ₹49 impulse trial packs, and the 15-pouch ₹199 Monthly Flat Box.',
    },
    {
      num: '05',
      badge: 'bg-[#141210] text-[#F59E0B]',
      titleColor: 'text-[#1C1917]',
      title: 'Disciplined Execution',
      desc: 'A capped ₹35 lakh six-month pilot with predefined thresholds and a clear scale-or-stop gate.',
    },
  ];

  const roadmap = [
    {
      phase: 'Pre-Launch',
      color: 'text-[#E85D04]',
      desc: 'Primary research, product prototypes, recipe testing, labels & quick-commerce listings.',
    },
    {
      phase: 'Months 1–2',
      color: 'text-[#9E1B1B]',
      desc: 'Launch 3 lead dishes across 2 cities alongside campus & night-canteen activation.',
    },
    {
      phase: 'Months 3–6',
      color: 'text-[#A16207]',
      desc: 'Monthly Flat Box rollout and full "Swaad Follows My Brother" meme campaign.',
    },
    {
      phase: 'Post-Pilot Gate',
      color: 'text-[#15803D]',
      desc: 'Scale only if repeat purchase (≥20% 30-day) and customer economics justify it.',
    },
  ];

  return (
    <SlideShell id="slide-11" theme="light" className="p-8 lg:p-11">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="font-bold text-[#9E1B1B]">11 · The Investment Thesis</span>
            <span className="text-[#78716C]" aria-hidden="true">/</span>
            <span className="text-[#78716C]">Why Back This Pilot</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-[32px] leading-[1.08] font-extrabold text-[#1C1917] tracking-tight text-balance">
            The Next Masala Customer Is Not in Someone&apos;s Kitchen.
            <br />
            <span className="text-[#9E1B1B]">They&apos;re Setting Up Their First One.</span>
          </h1>
        </div>
        <div className="text-right font-mono text-xs text-[#78716C] shrink-0">MANTRA MASALA</div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-5">
        <div className="lg:col-span-7 flex flex-col gap-2.5">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6] flex items-start gap-3.5"
            >
              <span className={`px-2 py-1 rounded font-mono text-xs font-bold shrink-0 ${p.badge}`}>
                {p.num}
              </span>
              <div>
                <div className={`text-xs font-extrabold uppercase tracking-wide ${p.titleColor}`}>
                  {p.title}
                </div>
                <p className="text-xs text-[#1C1917] mt-0.5 font-medium">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#E7E0D6] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1C1917]">
                Compact Pilot Roadmap
              </h2>
              <span className="font-mono text-[10px] text-[#9E1B1B] font-bold">6-MONTH HORIZON</span>
            </div>

            <div className="space-y-3">
              {roadmap.map((step, i) => (
                <div key={step.phase} className="p-3 rounded-xl bg-[#FAF6F0] border border-[#E7E0D6]">
                  <div className={`font-mono text-[10px] font-bold uppercase ${step.color}`}>
                    0{i + 1}. {step.phase}
                  </div>
                  <p className="text-xs font-semibold text-[#1C1917] mt-0.5">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#E7E0D6] text-[10.5px] text-[#78716C]">
            Scope discipline: No unsubstantiated equity valuation, funding ask, or national TAM invented.
          </div>
        </div>
      </main>

      <section className="bg-[#9E1B1B] text-white rounded-2xl p-4 flex items-center justify-between gap-6">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FDE047] font-bold mb-1">
            The Management Decision
          </div>
          <p className="text-[15px] font-bold leading-snug">
            &ldquo;We are not asking to outspend established masala brands. We are asking to enter a consumer
            segment they have not specifically designed their product experience around.&rdquo;
          </p>
        </div>
        <div className="font-mono text-xs font-bold text-white/85 shrink-0 tabular-nums">11 / 12</div>
      </section>
    </SlideShell>
  );
};

/* ──────────────────────────────────────────────────────────────────────────
   SLIDE 12 — CLOSING · MANTRA MASALA
   ────────────────────────────────────────────────────────────────────────── */
export const Slide12Closing: React.FC<{ onRestartDeck?: () => void }> = ({ onRestartDeck }) => {
  return (
    <SlideShell id="slide-12" theme="dark" className="p-8 lg:p-12">
      {/* Background Split-World Visual Backdrop */}
      <SafeImage
        src={ASSETS.heroSplitMasala}
        alt="Five Indian dishes prepared with Mantra Masala"
        fallbackTitle="Mantra Masala Feast"
        className="absolute inset-0 w-full h-full object-cover opacity-30 anim-kb-slow pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141210]/95 via-[#141210]/85 to-[#450A0A]/85 pointer-events-none" />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F59E0B] font-bold">
          Mantra Masala · Selling the Unsellable
        </div>
        <div className="font-mono text-[11px] text-white/80">
          IIM Rohtak · Marketing Management II
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-8">
        <div className="lg:col-span-7">
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#E85D04] font-bold mb-3">
            Thank You
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.06] font-extrabold text-white tracking-tight text-balance">
            THE FUTURE OF MASALA ISN&apos;T JUST WHAT GOES INTO THE PAN.
          </h1>
          <div className="mt-3 font-display text-2xl sm:text-3xl lg:text-[36px] leading-none font-extrabold text-[#F59E0B]">
            IT&apos;S WHAT COMES OUT OF IT.
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onRestartDeck}
              className="px-4 py-2 rounded-xl bg-[#9E1B1B] hover:bg-[#b91c1c] border border-[#E85D04]/60 font-mono text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              MANTRA MASALA – SELLING THE UNSELLABLE
            </button>
            <div className="text-lg font-extrabold italic text-[#FDE047]">
              &ldquo;Bhai, kuch toh daal.&rdquo;
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-[#F59E0B]/40 shadow-[0_24px_60px_rgba(0,0,0,0.8)] bg-[#1C1917]">
            <SafeImage
              src={ASSETS.pouchLineup5}
              alt="Five proposed Mantra dish pouches"
              fallbackTitle="Five Proposed Mantra Dish Pouches"
              className="w-full h-[260px] object-cover"
            />
            <div className="p-4 bg-[#141210] border-t border-white/10">
              <div className="flex flex-wrap gap-1.5 justify-center">
                {DISH_POUCHES.map((pouch) => (
                  <span
                    key={pouch.id}
                    style={{ backgroundColor: pouch.badgeBg, color: pouch.badgeText }}
                    className="px-2 py-0.5 rounded font-mono text-[10px] font-bold"
                  >
                    {pouch.fullLabel}
                  </span>
                ))}
              </div>
              <div className="text-center font-mono text-[9.5px] text-white/55 mt-2 uppercase tracking-widest">
                Proposed Dish-Led Concept Range · Emami Agrotech Ltd.
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 flex items-center justify-between text-[11px] text-white/60 border-t border-white/10 pt-3">
        <span>&ldquo;We are creating a new reason for a new generation to buy masala in the first place.&rdquo;</span>
        <span className="font-mono font-bold text-white tabular-nums shrink-0 ml-4">12 / 12</span>
      </footer>
    </SlideShell>
  );
};
