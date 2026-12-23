import React from 'react';
import Image from 'next/image';
import { FaChartLine, FaComments, FaGlobeAmericas, FaLayerGroup } from 'react-icons/fa';
import BookDemoButton from '@/components/ui/BookDemoButton';

const features = [
  {
    title: 'Open-Source Data Capture',
    text: 'Takes all unbiased conversations in 79 languages. No keyword limits – captures the full breadth of insight in the data.',
    image: 'data-capture.png',
    alt: 'Funnel combining traditional research, online data and survey data',
    highlight: 'A comprehensive AI-powered research and analytics tool',
    Icon: FaLayerGroup,
  },
  {
    title: '15-Point Emotion Scale',
    text: 'Human emotions are not linear. A logarithmic scale captures true emotional intensity.',
    image: 'emotion-scale.png',
    alt: '15 point logarithmic emotion scale from negative to positive',
    highlight: 'Going beyond simplistic sentiment analysis',
    Icon: FaChartLine,
  },
  {
    title: 'Built on Marketing Frameworks',
    text: 'Applies the KANO model for classifying customer needs into Delighters and Concerns.',
    image: 'kano.png',
    alt: 'KANO model chart of customer satisfaction against expectations',
    highlight: 'Deeper understanding of customer behavior and trends',
    Icon: FaGlobeAmericas,
  },
  {
    title: 'Genie',
    text: 'Conversational AI chatbot giving instant answers from your analyzed data.',
    image: 'genie.png',
    alt: 'Genie illustration',
    highlight: 'LLM chatbot, like ChatGPT on your research',
    Icon: FaComments,
  },
];

const PerceptionUnique = () => (
  <section aria-labelledby="perception-unique" className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-8">
    <p className="font-bold uppercase tracking-[0.2em] text-[#3fa9d8]">What makes Perception unique</p>
    <h2 id="perception-unique" className="mb-8 mt-3 text-2xl font-bold text-[#12284a] sm:text-3xl md:text-4xl">
      AI research that reads context, not just keywords
    </h2>
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {features.map(({ title, text, image, alt, highlight, Icon }, i) => (
        <li key={title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-md">
          <div className="mb-4 flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#12284a] font-bold text-white">{i + 1}</span>
            <Icon className="h-9 w-9 text-[#0d8fa0]" aria-hidden />
          </div>
          <h3 className="text-lg font-bold leading-snug text-[#12284a] lg:min-h-[3.5rem]">{title}</h3>
          <p className="mb-4 mt-2 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
          <div className="relative mb-3 h-44 rounded-lg border border-slate-200">
            <Image src={`/perception/unique/${image}`} alt={alt} fill sizes="280px" className="object-contain p-2" />
          </div>
          <p className="flex min-h-[3.5rem] items-center justify-center rounded-lg bg-[#1fb6d1] px-3 py-2 text-center text-sm font-semibold text-[#0b2545]">
            {highlight}
          </p>
        </li>
      ))}
    </ol>
    <div className="mt-10 text-center">
      <BookDemoButton interestedIn="perception-demo" />
    </div>
  </section>
);

export default PerceptionUnique;
