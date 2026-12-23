import React from 'react';
import { FaFilePdf } from 'react-icons/fa';

export const metadata = {
  title: 'Case Studies — Converse Global Consulting',
  description: 'Case studies from Converse Global Consulting using PERCEPTION.',
};

const BASE = 'https://cgassets.s3-us-west-2.amazonaws.com/assets';
const caseStudies = [
  { file: 'PERCEPTION+Snacking+GCC.pdf', title: 'Category Study in Snacks' },
  { file: 'PERCEPTION_Fan_Engagement_Football_SA.pdf', title: 'Fan Engagement in Football' },
  { file: 'PERCEPTION_Automobiles_India.pdf', title: 'Automobile in India' },
  { file: 'PERCEPTION_Banking_Saudi_Arabia.pdf', title: 'Banking in Saudi Arabia' },
  { file: 'Fintech_smart_by_CGC.pdf', title: 'AI in Financial Services' },
];

export default function CaseStudiesPage() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      <h1 className="mb-10 text-center text-3xl font-bold text-[var(--primary)] md:text-4xl">CASE STUDIES</h1>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map(({ file, title }) => (
          <li key={file}>
            <a
              href={`${BASE}/${file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full items-center gap-4 rounded-xl border border-slate-200 p-6 font-semibold text-gray-900 shadow-sm transition-shadow hover:shadow-lg"
            >
              <FaFilePdf className="h-8 w-8 shrink-0 text-[#1c7f8a]" aria-hidden />
              {title}
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
