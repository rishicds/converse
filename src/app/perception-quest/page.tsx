import React from 'react';
import Image from 'next/image';
import {
  FaBolt, FaBullseye, FaChartBar, FaCheck, FaComments, FaGlobe, FaHeart, FaLayerGroup, FaLightbulb, FaShieldAlt, FaTasks, FaUsers,
} from 'react-icons/fa';
import BookDemoButton from '@/components/ui/BookDemoButton';

export const metadata = {
  title: 'Perception + Quest — Integrated Customer Research',
  description: 'PERCEPTION and QUEST combine unprompted voice with structured measurement to answer strategic business questions.',
};

const outcomes = [
  { Icon: FaCheck, title: 'Validated', text: 'Themes found in conversation are tested on representative samples.' },
  { Icon: FaLightbulb, title: 'Explained', text: 'Measured scores gain the emotional why behind them.' },
  { Icon: FaTasks, title: 'Prioritised', text: 'Frequency, emotion and prevalence combine into a ranked agenda.' },
];

const tone = {
  PERCEPTION: 'bg-[#0f7c8f] text-white',
  QUEST: 'bg-[#1fb6d1] text-[#0b2545]',
  BOTH: 'bg-[#f3a43f] text-[#0b2545]',
};
const questions = [
  { Icon: FaComments, title: 'WHAT', text: 'What are people saying about us and our rivals?', by: 'PERCEPTION' },
  { Icon: FaHeart, title: 'WHY', text: 'Why do they feel that way, and how strongly?', by: 'PERCEPTION' },
  { Icon: FaChartBar, title: 'HOW MANY', text: 'How widespread is it across the market?', by: 'QUEST' },
  { Icon: FaUsers, title: 'WHO', text: 'Which customer groups are affected?', by: 'QUEST' },
  { Icon: FaBullseye, title: 'WHAT NEXT', text: 'What do we do first, and is it working?', by: 'BOTH' },
] as const;

const engines: { head: string; sub: string; headClass: string; bodyClass: string; items: { lead?: string; text: string }[] }[] = [
  {
    head: 'PERCEPTION mines',
    sub: 'the unprompted voice',
    headClass: tone.PERCEPTION,
    bodyClass: 'bg-[#f3f8fa]',
    items: [
      { text: 'Unsupervised themes and sub-themes' },
      { text: 'Emotive intensity on a 15-point logarithmic scale, with KANO' },
      { text: 'Competitor narratives and trust signals' },
      { text: '79 languages, up to 24 months back' },
    ],
  },
  {
    head: 'ONLY TOGETHER',
    sub: 'insight neither engine delivers alone',
    headClass: tone.BOTH,
    bodyClass: 'bg-[#fff5e3]',
    items: [
      { lead: 'Sized themes:', text: 'how many people share each theme' },
      { lead: 'Emotion-weighted priorities:', text: 'importance reflects feeling, not just frequency' },
      { lead: 'Validated drivers:', text: 'conversation drivers confirmed by survey data' },
      { lead: 'Segment narratives:', text: 'what each group cares about, in its own words' },
      { lead: 'Early-warning loops:', text: 'live signals trigger targeted re-measurement' },
    ],
  },
  {
    head: 'QUEST measures',
    sub: 'at scale and with rigour',
    headClass: tone.QUEST,
    bodyClass: 'bg-[#f3f8fa]',
    items: [
      { text: 'Awareness, usage, NPS and CSAT' },
      { text: 'Segment sizing by income and occupation' },
      { text: 'Competitor benchmarks across markets' },
      { text: 'Fraud-checked, real-time monitored fieldwork' },
    ],
  },
];

const values = [
  { Icon: FaShieldAlt, title: 'Confidence', text: 'Findings triangulated across unprompted and measured evidence, with fraud checks on every response.' },
  { Icon: FaBolt, title: 'Speed', text: 'Genie answers questions in minutes and QUEST progress is visible in real time.' },
  { Icon: FaGlobe, title: 'Reach', text: 'Conversation mined across many sources in 79 languages and time travel up to 24 months, with multi-channel fieldwork.' },
  { Icon: FaLayerGroup, title: 'Efficiency', text: 'Automated survey design and analytics, with unlimited dashboard users.' },
];

const stats = [
  ['79', 'languages analysed'],
  ['24', 'months of back data'],
  ['20B+', 'data points behind our LLMs'],
  ['15', 'point emotive intensity logarithmic scale'],
];

const Perception = ({ className }: { className: string }) => (
  <Image src="/products/perception.png" alt="PERCEPTION" width={800} height={103} className={`${className} w-auto`} />
);
const Quest = ({ className }: { className: string }) => (
  <Image src="/products/quest.png" alt="Quest" width={600} height={308} className={`${className} w-auto`} />
);
const LogoPair = () => (
  <div className="flex items-center justify-center gap-3 text-2xl">
    <Perception className="h-6 sm:h-9" />+<Quest className="h-12 sm:h-16" />
  </div>
);

export default function PerceptionQuestPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 md:space-y-24 md:py-14 lg:px-8">
      {/* Integrated approach */}
      <section>
        <LogoPair />
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h1 className="mb-4 text-xl font-bold uppercase tracking-wider text-[#16618a] md:text-2xl">
              Integrated approach to answer strategic business questions
            </h1>
            <div className="space-y-4 leading-relaxed text-gray-800 md:text-lg">
              <p>From decades of experience we understand that strategic business decisions need answers and sometimes a single method does not provide them.</p>
              <p>By combining traditional customer research with AI technology, we create an integrated approach that not only delivers answers but also connects each insight to the next, revealing a deeper understanding of the customer.</p>
            </div>
          </div>
          <figure className="lg:col-span-2">
            <Image src="/perception/quest/research-meeting.jpg" alt="Team reviewing research charts on a laptop" width={480} height={320} className="w-full rounded-lg shadow-lg" priority />
            <figcaption className="mt-1 text-xs text-gray-500">
              Image source:{' '}
              <a className="hover:underline" href="https://www.forbes.com/councils/theyec/2022/12/19/7-types-of-market-research-and-how-to-improve-them/" target="_blank" rel="noopener noreferrer">
                Forbes
              </a>
            </figcaption>
          </figure>
        </div>

        <h2 className="mb-8 mt-12 text-center text-xl font-bold text-[#138ea5] md:text-3xl">
          Insight is strongest where unprompted voice meets structured measurement
        </h2>
        <div className="grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="relative mx-auto aspect-[1.72] w-full max-w-2xl text-[11px] leading-snug sm:text-base">
              <div className="absolute left-0 aspect-square w-[58%] rounded-full bg-[#0f7c8f]" />
              <div className="absolute right-0 aspect-square w-[58%] rounded-full border border-[#5b4aa3] bg-[#1fb6d1]/70" />
              <div className="absolute left-[7%] top-[30%] w-[33%] text-white">
                <Image src="/products/perception-white.png" alt="PERCEPTION" width={800} height={104} className="mb-3 w-full" />
                <p className="font-semibold">Unprompted voice</p>
                <p>Themes, emotions, narratives</p>
              </div>
              <p className="absolute left-[42%] top-1/2 w-[16%] -translate-y-1/2 text-center font-bold text-white">Integrated insight</p>
              <div className="absolute right-[6%] top-[27%] w-[32%] text-[#0b2545]">
                <Image src="/products/quest-white.png" alt="Quest" width={600} height={204} className="mb-3 w-3/4" />
                <p className="font-semibold">Structured measurement</p>
                <p>Prevalence, segments, benchmarks</p>
              </div>
            </div>
            <p className="mt-4 text-center italic text-[#8a2f8f]">Overlap = validated, explained and prioritised</p>
          </div>
          <ul className="space-y-6 lg:col-span-2">
            {outcomes.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-center gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f3a43f] text-white"><Icon size={24} aria-hidden /></span>
                <div>
                  <h3 className="text-xl font-bold text-[#0b2545]">{title}</h3>
                  <p className="text-gray-700">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Five answers */}
      <section>
        <h2 className="mb-8 text-center text-xl font-bold text-[#138ea5] md:text-3xl">
          Strategic decisions need five answers and no single method supplies them all
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-2 hidden h-20 items-center justify-center rounded-lg shadow-md lg:flex"><Perception className="h-7" /></div>
          <div className="col-span-2 hidden h-20 items-center justify-center rounded-lg shadow-md lg:flex"><Quest className="h-14" /></div>
          {questions.map(({ Icon, title, text, by }, i) => (
            <div key={title} className={`flex flex-col rounded-lg bg-[#f3f8fa] p-5 shadow-md ${i === 0 ? 'lg:col-start-1' : ''}`}>
              <span className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${tone[by]}`}><Icon size={24} aria-hidden /></span>
              <h3 className="mb-2 text-xl font-bold text-[#0b2545]">{title}</h3>
              <p className="mb-5 flex-1 text-gray-800">{text}</p>
              <span className={`rounded-full py-1.5 text-center text-sm font-bold tracking-wider ${tone[by]}`}>{by}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Two engines */}
      <section>
        <LogoPair />
        <h2 className="mx-auto mb-8 mt-6 max-w-4xl text-center text-xl font-bold tracking-wide text-[#16618a] md:text-3xl">
          Two engines, one insights system delivering integrated insights for strategic business decisions
        </h2>
        <div className="grid gap-5 lg:grid-cols-[3fr_4fr_3fr]">
          {engines.map(({ head, sub, headClass, bodyClass, items }) => (
            <div key={head} className={`overflow-hidden rounded-lg shadow-md ${bodyClass}`}>
              <div className={`px-6 py-4 ${headClass}`}>
                <h3 className="text-xl font-bold">{head}</h3>
                <p className="text-sm">{sub}</p>
              </div>
              <ul className="list-disc space-y-3 py-6 pl-10 pr-6 text-gray-900">
                {items.map(({ lead, text }) => (
                  <li key={text}>{lead && <strong className="text-[#0b2545]">{lead} </strong>}{text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-2xl font-bold text-[#3fa9d8] md:text-3xl">Listen. Ask. Decide.</p>
      </section>

      {/* Value */}
      <section>
        <p className="text-center font-bold uppercase tracking-[0.2em] text-[#d9601f]">Value to the business</p>
        <h2 className="mx-auto mb-8 mt-3 max-w-4xl text-center text-2xl font-bold text-[#16618a] md:text-4xl">
          The combination raises the confidence, speed and reach of decisions
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, text }) => (
            <div key={title} className="rounded-lg bg-[#f3f8fa] p-6 shadow-md">
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1fb6d1] text-white"><Icon size={24} aria-hidden /></span>
              <h3 className="mb-2 text-xl font-bold text-[#0b2545]">{title}</h3>
              <p className="text-gray-800">{text}</p>
            </div>
          ))}
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-6 rounded-lg bg-[#0b2545] p-8 text-center text-white lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt>{label}</dt>
              <dd className="mb-1 text-4xl font-bold text-[#45b3e6] md:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 text-center"><BookDemoButton interestedIn="perception-quest-demo" /></div>
      </section>
    </main>
  );
}
