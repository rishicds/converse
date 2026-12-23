import React from 'react';
import Link from 'next/link';
import {
  LuBox, LuCalendarDays, LuChartArea, LuChartPie, LuCircleCheck, LuExternalLink, LuFileChartColumn, LuGlobe, LuGrid3X3,
  LuMessagesSquare, LuRefreshCw, LuSearch, LuSettings, LuSquareActivity, LuStore, LuTags, LuTriangleAlert,
} from 'react-icons/lu';
import BookDemoButton from '@/components/ui/BookDemoButton';
import { card, color, darkCard, Disclosure, Eyebrow, heading, IconBadge, Screen, SyntellioLogo } from '@/components/Syntellio/shared';

export const metadata = {
  title: 'Syntellio — Shopper & Retail Decision Studio',
  description: 'SYNTELLIO measures the impact of promotional pricing, displays, in-store assets and festivals, and shows where the next dollar earns the most.',
};

const proofPoints = [
  { Icon: LuBox, color: color.teal, title: 'Across industries', text: 'CPG · Fresh · Beauty · Electronics · Fashion' },
  { Icon: LuGlobe, color: color.blue, title: 'Built to scale', text: 'Add retailers, markets, users and licences' },
  { Icon: LuRefreshCw, color: color.green, title: 'Always current', text: 'Categories, brands, SKUs and markets, refreshed as new data lands' },
];

const questionGroups = [
  {
    Icon: LuTags, color: color.orange, title: 'Promotions',
    items: [
      'What are retailers promoting, and how effective are those offers?',
      'Which offer types win: price bundles or % price-offs?',
      'What is the ROI on my promotions?',
      'Which brands are promoted most, and how do they perform across retailers?',
    ],
  },
  {
    Icon: LuStore, color: color.teal, title: 'In-store assets',
    items: [
      'What is the return per $ invested, by asset type?',
      'What is the synergy between my promotion and my display?',
      'Where should the next $ go?',
      'What if a retailer stops allowing promoters?',
    ],
  },
  {
    Icon: LuChartPie, color: color.blue, title: 'Share, price & shelf',
    items: [
      'Is my share growth real volume, or bought with price?',
      'Where am I losing sales on the shelf, and what is the gap worth?',
      'Which product, in which banner, moved the number?',
    ],
  },
  {
    Icon: LuCalendarDays, color: color.purple, title: 'Seasons & plans',
    items: [
      'How do promotions shift by season and key events through the year?',
      'What does next quarter look like, and how wrong was the forecast last time?',
      'What would have to be true to hit my number?',
    ],
  },
];

const pillars = [
  {
    Icon: LuSearch, color: color.teal, title: 'Syndicated research',
    text: "Computer vision and OCR turn retailers' e-brochures, leaflets and public web and app data into structured data, across multiple languages: what is promoted, where, how deep and for how long.",
    screen: { name: 'promotion-depth', width: 1401, height: 937 }, caption: 'Promotion depth by banner and leaflet week',
  },
  {
    Icon: LuChartArea, color: color.blue, title: 'The Decision Studio',
    text: "An interactive dashboard: the month in one sentence, four KPI tiles with their caveats, promo trends across brands, SKUs, retailers and markets, and a three-click drill from the company number to one product's weeks.",
    screen: { name: 'month-in-one-screen', width: 1800, height: 671 }, caption: 'The month in one screen',
  },
  {
    Icon: LuMessagesSquare, color: color.purple, title: 'GENIE',
    text: 'Ask in plain words and get a clear answer from your analysed data, with its sources and a confidence rating. What-if questions open the right simulator, so every number comes from the calculator.',
    screen: { name: 'genie-answer', width: 1648, height: 940 }, caption: 'An answer with its confidence and chart',
  },
];

const reasons = [
  { Icon: LuTriangleAlert, color: color.red, title: 'It refuses to guess', text: "If your history can't support an answer, it says so and names what would." },
  { Icon: LuExternalLink, color: color.teal, title: 'Every number traced', text: 'Definitions one click away, a caveat on every figure, sources on every GENIE answer.' },
  { Icon: LuSquareActivity, color: color.purple, title: 'Error shown first', text: 'Each forecast is scored against last year before you see next quarter.' },
  { Icon: LuCalendarDays, color: color.orange, title: 'Festival-aware', text: 'Ramadan and Eid in the weeks they really fall, from the lunar rules.' },
  { Icon: LuCircleCheck, color: color.green, title: "Proven before it's trusted", text: 'Every model must pass a validation gate before its numbers are published.' },
  { Icon: LuFileChartColumn, color: color.blue, title: 'Finished, editable output', text: 'Five report packs, from the Monday note to the board, as PowerPoint and Word.' },
  { Icon: LuSettings, color: color.navy, title: 'Configured, not coded', text: 'Your categories, banners, assets and definitions, set per client; no developer.' },
  { Icon: LuGrid3X3, color: color.teal, title: 'Works with your data', text: 'Store-by-week ePOS, partial feeds or market level only: it says what each supports.' },
];

export default function SyntellioPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 md:space-y-24 md:py-14 lg:px-8">
      <section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SyntellioLogo className="mb-8 h-9 md:h-11" />
            <Eyebrow>Shopper &amp; retail decision studio</Eyebrow>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-[#12284a] md:text-5xl">
              Know what&apos;s driving your share. Invest where it returns.
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-[#12284a]">
              SYNTELLIO measures the impact of promotional pricing, displays, in-store assets and festivals across retailers, markets, categories and brands, and shows where the next dollar earns the most. An interactive retail dashboard powered by machine learning.
            </p>
            <BookDemoButton interestedIn="syntellio-demo" />
          </div>
          <Screen name="home-screen" width={1800} height={1113} alt="SYNTELLIO dashboard home screen with KPI tiles for sales, share, promotion and stores" />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {proofPoints.map(p => (
            <li key={p.title} className={`${darkCard} flex items-center gap-4`}>
              <IconBadge Icon={p.Icon} color={p.color} />
              <div>
                <h2 className="font-bold">{p.title}</h2>
                <p className="text-sm text-slate-300">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={`${heading} mb-8 flex flex-wrap items-center gap-x-3 gap-y-2`}>
          The questions <SyntellioLogo className="h-7 md:h-9" /> answers, every week
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {questionGroups.map(g => (
            <div key={g.title} className={card}>
              <IconBadge Icon={g.Icon} color={g.color} />
              <h3 className="mb-4 mt-4 text-xl font-bold text-gray-900">{g.title}</h3>
              <ul className="list-disc space-y-3 pl-5 text-gray-800">
                {g.items.map(q => <li key={q}>{q}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <Eyebrow>One platform</Eyebrow>
        <h2 className={`${heading} mb-8`}>24/7 business analytics, instant answers, one seamless studio</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map(p => (
            <div key={p.title} className={`${card} flex flex-col`}>
              <div className="mb-4 flex items-center gap-4">
                <IconBadge Icon={p.Icon} color={p.color} />
                <h3 className="text-xl font-bold text-gray-900">{p.title}</h3>
              </div>
              <p className="mb-6 text-slate-600">{p.text}</p>
              <figure className="mt-auto">
                <Screen {...p.screen} alt={`SYNTELLIO screen: ${p.caption}`} />
                <figcaption className="mt-3 text-center text-sm text-slate-500">{p.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>
        <Disclosure />
      </section>

      <section>
        <Eyebrow>Why Syntellio</Eyebrow>
        <h2 className={`${heading} mb-8 flex flex-wrap items-center gap-x-3 gap-y-2`}>
          Why teams choose <SyntellioLogo className="h-7 md:h-9" />
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(r => (
            <div key={r.title} className={darkCard}>
              <IconBadge Icon={r.Icon} color={r.color} />
              <h3 className="mb-2 mt-4 text-lg font-bold">{r.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{r.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/syntellio/how-it-works" className="inline-block rounded-full bg-[#1c7f8a] px-10 py-3 font-semibold text-white transition-colors hover:bg-[#156570]">
            Know More
          </Link>
        </div>
      </section>
    </main>
  );
}
