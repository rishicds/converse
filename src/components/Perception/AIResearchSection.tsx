import Image from 'next/image';
import React from 'react';

// Image size constants
const IMAGE_WIDTH = 1200;
const IMAGE_HEIGHT = 900;

const comparisonRows: { label: string; sml: string; perception: string }[] = [
  { label: 'Configuration', sml: 'Key words', perception: 'Contextual (LLM)' },
  { label: 'Sentiment analysis', sml: 'Simplistic', perception: 'Quantifying emotions' },
  { label: 'Brand Health', sml: '✗', perception: '✔' },
  { label: 'Purchase Driver', sml: '✗', perception: '✔' },
  { label: 'Emerging ideas', sml: '✗', perception: '✔' },
  { label: 'Data source', sml: 'Social media', perception: 'Multi-dimensional (Offline and Online)' },
  { label: 'Languages', sml: 'Limited', perception: 'Large number (79)' },
  { label: 'Actionable Insights', sml: '✗', perception: '✔' },
  { label: 'Word Cloud', sml: '✔', perception: '✔' },
  { label: 'Visualization', sml: 'SaaS', perception: 'Custom made with GENIE (conversational reasoning tool)' }
];

const AIResearchSection: React.FC = () => {
  return (
    <section aria-labelledby="ai-research-heading" className="font-inter overflow-x-hidden max-w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 space-y-12 md:space-y-16 lg:space-y-20">
        <Image
          src="/perception.png?v=2"
          alt="PERCEPTION – Authentic insights, driving performance"
          width={421}
          height={107}
          className="mx-auto w-64 md:w-80 h-auto"
        />
        <div className="flex flex-col lg:flex-row items-start gap-6 md:gap-8 max-w-full">
          <div className="w-full lg:w-1/2 flex flex-col">
            <h2 id="ai-research-heading" className="text-xl sm:text-2xl font-bold tracking-widest mb-4 md:mb-6 uppercase text-[#3fa9d8]">AI Powered Research and Analytics</h2>
            <p className="text-[#303030] leading-relaxed text-base md:text-lg mb-4">
              Our proprietary AI-powered research analytics tool PERCEPTION uncovers real, unbiased insights from unstructured data such as online sources and as well as from internal client data. It goes over and above what other AI tools can deliver.
            </p>
            <p className="text-base md:text-lg font-semibold text-[#0f1417] p-3 rounded mb-6 md:mb-8">
              Key differences of PERCEPTION vs other AI research tools are:
            </p>
            <div className="w-full overflow-hidden">
              <div className="overflow-x-auto border rounded shadow-sm">
                <table className="w-full text-xs sm:text-sm md:text-base min-w-[300px] sm:min-w-[400px] md:min-w-[480px]">
                  <thead>
                    <tr className="bg-[#d00] text-white">
                      <th className="px-1 sm:px-2 md:px-4 py-2 font-semibold text-left w-1/3 text-xs sm:text-sm">
                        <span className="sr-only">Attribute</span>
                      </th>
                      <th className="text-left px-1 sm:px-2 md:px-4 py-2 font-semibold w-1/3 text-xs sm:text-sm">SMLs</th>
                      <th className="text-left px-1 sm:px-2 md:px-4 py-2 font-semibold w-1/3 text-xs sm:text-sm">PERCEPTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map(row => (
                      <tr key={row.label} className="odd:bg-gray-50">
                        <th scope="row" className="px-1 sm:px-2 md:px-4 py-2 font-semibold text-[#222] align-top text-left text-xs sm:text-sm break-words">{row.label}</th>
                        <td className="px-1 sm:px-2 md:px-4 py-2 text-[#444] text-xs sm:text-sm break-words">{row.sml}</td>
                        <td className="px-1 sm:px-2 md:px-4 py-2 text-[#0f4d63] font-medium text-xs sm:text-sm break-words">{row.perception}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="w-screen lg:w-1/2 flex-shrink-0 -ml-3 sm:-ml-4 md:-ml-6 lg:ml-0">
            <div className="flex flex-row lg:flex-col gap-0 lg:gap-4">
              <Image
                src="/perception/uns.png?v=2"
                alt="Unstructured data visualization"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                className="perception-global-img w-1/2 lg:w-full h-auto object-cover lg:rounded lg:shadow-lg"
                priority
                sizes="(max-width: 1024px) 50vw, 100vw"
              />
              <Image
                src="/perception/uns2.png?v=2"
                alt="Unstructured data visualization"
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                className="perception-global-img w-1/2 lg:w-full h-auto object-cover lg:rounded lg:shadow-lg"
                priority
                sizes="(max-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIResearchSection;
