import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

interface InsightItem {
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	imagePosition?: string;
	chart?: { src: string; alt: string; width: number; height: number; className: string };
}

const insightItems: InsightItem[] = [
	{
		title: 'Brand Health Assessment',
		description:
			"Brand health tracking, measures how your brand is performing on awareness, trial usage and brand positioning KPIs. You’ll get a clear picture of your brand’s perception and will understand what aspects of the brand funnel need improvement.",
		image: '/perception/unstructured/bha.png?v=3',
		imageAlt: 'PERCEPTION dashboard showing brand themes by positivity and count',
		imagePosition: '23% 50%', // keep the monitor's left edge and theme labels in the narrow crop
	},
	{
		title: 'Influencer Impact',
		description:
			"Influencers have taken social media by storm. Should they be part of your media plan? How do you choose the right ones for your brand? Is it through impressions, reach, engagement, referral traffic, conversion or growth of followers? Which influencers connect passionately with your TG ? We’ll help you make sense of it all.",
		image: '/perception/unstructured/influencer.png?v=2',
		imageAlt: 'Influencer marketing concept',
		chart: {
			src: '/perception/unstructured/influencer-chart.png',
			alt: 'Bar chart by platform: Instagram 36.9%, TikTok 29.8%, X 15.8%, Facebook 14.7%, Snapchat 7.1%, YouTube 3.3%',
			width: 342,
			height: 439,
			className: 'w-[50%]',
		},
	},
	{
		title: 'Campaign Evaluation & Media optimization',
		description:
			"Are customers aware of your campaign? Do they understand what you intended to communicate or are they getting a different message? Is further optimization of your creative or your media mix required? We’ll get clear answers for you without any bias.",
		image: '/perception/unstructured/campaign.png?v=2',
		imageAlt: 'Team working at laptops',
	},
	{
		title: 'Customer Experience',
		description:
			"Is customer experience one of your brand’s KPIs? How do your customers feel about your product or service? With our AI capability we are equipped to analyze internal data (open text and voice calls) as well as external data (online conversations) for a comprehensive insights analysis.",
		image: '/perception/unstructured/customer.png?v=2',
		imageAlt: 'Customer service operations',
		chart: {
			src: '/perception/unstructured/customer-chart.png',
			alt: 'Radar chart of agent performance: professionalism, clarity, knowledge, ownership, empathy',
			width: 817,
			height: 639,
			className: 'w-[55%]',
		},
	},
	{
		title: 'Brand Communication & Analysis',
		description:
			'Analyze unbiased data for a full understanding of your audience, category and your brand. Leverage authentic game-changing insights and emerging trends to form your marketing strategy.',
		image: '/perception/unstructured/brandanalysis.png?v=2',
		imageAlt: 'Digital communication icons',
	},
	{
		title: 'Competitive Intelligence',
		description:
			"Understand and learn about what's happening in the world outside your business. Evaluate your key competitors without bias, identify competitive risks and challenges. Discover new opportunities that can help your brand grow faster.",
		image: '/perception/unstructured/compintelligence.png?v=2',
		imageAlt: 'Competitive strategy chess pieces',
	},
	{
		title: 'Post Launch Assessment',
		description:
			'Post product launch is often the most underestimated phase in new product development. Post launch is not just celebrating your achievement but also understanding how well your product is accepted and whether adjustments are required.',
		image: '/perception/unstructured/postlaunch.png?v=2',
		imageAlt: 'New product celebration graphic',
	},
	{
		title: 'Customer Switching Analysis',
		description:
			'What are customers’ key motivations for choosing a brand? What are the main factors influencing switching behavior? What triggered your customer to switch to your competitor? What do you need to do to retain your customers? Gain authentic insights through us.',
		image: '/perception/unstructured/consumerswitching.png?v=2',
		imageAlt: 'Consumers analyzing data',
	},
];

const Section: React.FC<{ item: InsightItem; reverse?: boolean }> = ({ item, reverse }) => {
	return (
		<div className={`flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6 ${reverse ? 'lg:flex-row-reverse' : ''} w-full`}>
			<div className="relative w-full lg:w-1/2 aspect-[16/10] sm:aspect-[4/3] flex-shrink-0 rounded-sm overflow-hidden border border-neutral-200 bg-neutral-50">
				<Image
					src={item.image}
					alt={item.imageAlt}
					fill
					className="object-cover"
					style={{ objectPosition: item.imagePosition }}
					sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
				/>
				{item.chart && (
					<Image
						src={item.chart.src}
						alt={item.chart.alt}
						width={item.chart.width}
						height={item.chart.height}
						className={`absolute bottom-2 right-2 h-auto rounded-md bg-white p-1 shadow-lg ${item.chart.className}`}
					/>
				)}
			</div>
			<div className="flex-1 lg:flex lg:flex-col lg:justify-start min-w-0">
				<h3 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight mb-2 md:mb-3 leading-tight">{item.title}</h3>
				<p className="text-sm md:text-base leading-relaxed text-neutral-700 break-words">{item.description}</p>
			</div>
		</div>
	);
};

export const metadata = {
	title: 'Perception — Key Applications',
	description:
		'Key applications of PERCEPTION: brand health, influencer impact, campaign evaluation, customer experience and more.',
};

export default function UnstructuredPerceptionPage() {
		return (
			<main className="px-4 sm:px-6 md:px-8 lg:px-14 py-6 sm:py-8 md:py-12 lg:py-20 max-w-7xl mx-auto w-full overflow-hidden">
				<h1 className="mb-8 md:mb-12 flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-3 text-center text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-wide text-gray-600">
					<span>Key applications of</span>
					<Image src="/products/perception.png" alt="PERCEPTION" width={800} height={103} className="h-7 md:h-8 w-auto" />
					<span>in unstructured data analysis</span>
				</h1>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
					{insightItems.map((item, idx) => (
						<Section key={item.title} item={item} reverse={idx % 2 === 1} />
					))}
				</div>
				<div className="mt-12 text-center">
					<Link href="/perception" className="text-sm text-blue-700 hover:underline">← Back to Perception</Link>
				</div>
			</main>
		);
}


