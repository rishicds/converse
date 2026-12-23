import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaMoon, FaShoppingCart, FaSnowflake, FaStore, FaTags } from 'react-icons/fa';
import { LuCalculator, LuChartPie, LuGrid3X3, LuSquareActivity } from 'react-icons/lu';
import BookDemoButton from '@/components/ui/BookDemoButton';
import { card, color, darkCard, Disclosure, Eyebrow, heading, IconBadge, Screen } from '@/components/Syntellio/shared';

export const metadata = {
  title: 'Syntellio — How It Works',
  description: 'What SYNTELLIO measures, how its below-the-line response model works, and a look inside the Decision Studio.',
};

const levers = [
  { Icon: FaTags, color: color.teal, title: 'Price promotions', text: 'Leaflet and pamphlet offers: depth, duration and mechanic. Usually the lever with the most data.' },
  { Icon: FaMoon, color: color.purple, title: 'Festival & thematic displays', text: 'Ramadan, Eid, National Day, Christmas, Diwali, Back to School, with or without a price promotion.' },
  { Icon: FaSnowflake, color: color.navy, title: 'Chillers & cold-chain assets', text: 'Branded chillers placed in outlets: a core asset for any chilled or frozen portfolio.' },
  { Icon: FaStore, color: color.orange, title: 'G1 / G2 main-aisle displays', text: 'Entry-aisle placements with the highest shopper traffic, against a corner shoppers may never pass.' },
];

const streams = [
  { Icon: FaShoppingCart, color: color.teal, title: 'ePOS sales', text: 'Outlet × SKU × week' },
  { Icon: FaTags, color: color.purple, title: 'Promotion & leaflet tracker', text: 'Offers, dates, depth, mechanic' },
  { Icon: FaSnowflake, color: color.navy, title: 'In-store asset register', text: 'Chillers, festival displays, G1/G2, promoters, sampling; $ invested' },
];

const features = [
  {
    Icon: LuChartPie, color: color.blue, title: 'Value against volume share',
    text: 'A share gain bought with price is not a share gain: both shares in one chart, the gap between them named.',
    screen: { name: 'value-volume-share', width: 1800, height: 640 },
  },
  {
    Icon: LuCalculator, color: color.teal, title: 'The asset ledger',
    text: 'Return per $ for every in-store asset, measured against matched control stores, with a verdict: earning its cost, breaking even or burning budget.',
    screen: { name: 'asset-ledger', width: 1401, height: 937 },
  },
  {
    Icon: FaStore, color: color.orange, title: 'The distribution watchlist',
    text: 'The products missing from stores that sell their category, ranked by what the gap is worth a quarter.',
    screen: { name: 'distribution-watchlist', width: 1401, height: 717 },
  },
  {
    Icon: LuSquareActivity, color: color.purple, title: 'A forecast you can trust',
    text: 'Twelve months per category, with a range and its error against simply repeating last year, shown before the forecast.',
    screen: { name: 'forecast', width: 1800, height: 794 },
  },
];

const Arrow = () => <FaArrowRight className="h-6 w-6 rotate-90 self-center justify-self-center text-[#1c7f8a] lg:rotate-0" aria-hidden />;

export default function SyntellioHowItWorksPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 md:space-y-24 md:py-14 lg:px-8">
      <section>
        <Eyebrow>What it measures</Eyebrow>
        <h1 className={`${heading} mb-8`}>Multiple in-store levers, one read on what works</h1>
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {levers.map(l => (
              <div key={l.title} className={card}>
                <div className="mb-4 flex items-center gap-4">
                  <IconBadge Icon={l.Icon} color={l.color} />
                  <h2 className="text-lg font-bold text-gray-900">{l.title}</h2>
                </div>
                <p className="text-slate-600">{l.text}</p>
              </div>
            ))}
          </div>
          <div className={`${darkCard} space-y-4`}>
            <h2 className="text-xl font-bold text-[#45c5cf]">An MMM-style read on below-the-line activity</h2>
            <p>Extend the price-promotion tracker and ePOS integration to the assets shoppers actually see in store.</p>
            <p>Also measured: in-store promoters, sampling and checkout displays, each against matched control stores.</p>
            <p><strong>Result:</strong> which levers work where, and at what return, for revenue-growth, trade-marketing and shopper teams.</p>
          </div>
        </div>
      </section>

      <section>
        <Eyebrow>How it works</Eyebrow>
        <h2 className={`${heading} mb-8`}>Three data streams feed one below-the-line response model</h2>
        <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <ul className="grid gap-5">
            {streams.map(s => (
              <li key={s.title} className={`${card} flex items-center gap-4`}>
                <IconBadge Icon={s.Icon} color={s.color} />
                <div>
                  <h3 className="font-bold text-gray-900">{s.title}</h3>
                  <p className="text-sm text-slate-600">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Arrow />
          <div className={darkCard}>
            <IconBadge Icon={LuGrid3X3} color={color.teal} />
            <h3 className="mb-4 mt-4 text-xl font-bold text-[#45c5cf]">Harmonised dataset</h3>
            <ul className="list-disc space-y-3 pl-5">
              <li>One row per SKU × outlet × week</li>
              <li>Promotion windows aligned to ePOS weeks</li>
              <li>Asset start and end dates, and placement, flagged per outlet</li>
              <li>Festival weeks from a calendar built on the lunar rules</li>
            </ul>
          </div>
          <Arrow />
          <div className={card}>
            <h3 className="mb-4 text-xl font-bold text-gray-900">What you get</h3>
            <ul className="list-disc space-y-3 pl-5 text-gray-800">
              <li><strong>Incremental sales by lever:</strong> promotion elasticity, uplift % and ROI</li>
              <li>Promotion × display synergy</li>
              <li>Return per $ invested, by asset type*</li>
              <li>Festival-by-festival effect</li>
              <li>A forecast with its own error shown first</li>
              <li>Where to reallocate the next $</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-500 lg:text-right">* Subject to data availability by SKU and store, for regular and promoted products</p>
      </section>

      <section>
        <Eyebrow>Inside the Decision Studio</Eyebrow>
        <h2 className={`${heading} mb-8`}>The answer first, then the evidence behind it</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {features.map(f => (
            <div key={f.title} className={`${card} flex flex-col gap-5`}>
              <div className="flex items-start gap-4">
                <IconBadge Icon={f.Icon} color={f.color} />
                <div>
                  <h3 className="mb-1 text-xl font-bold text-gray-900">{f.title}</h3>
                  <p className="text-slate-600">{f.text}</p>
                </div>
              </div>
              <div className="my-auto"><Screen {...f.screen} alt={`SYNTELLIO screen: ${f.title}`} /></div>
            </div>
          ))}
        </div>
        <Disclosure />
        <div className="mt-10 flex flex-col items-center gap-5">
          <BookDemoButton interestedIn="syntellio-demo" />
          <Link href="/syntellio" className="text-sm text-blue-700 hover:underline">← Back to Syntellio</Link>
        </div>
      </section>
    </main>
  );
}
