import type { Metadata } from 'next';
import Link from 'next/link';

import resources from './resources.json';

type Resource = {
  url: string;
  title: string;
};

export const metadata: Metadata = {
  title: 'Resources | Aitherapy',
  description:
    'Explore free guides, mental health tips, and expert insights from Aitherapy. Our resources help you build emotional resilience, improve well-being, and get the most out of AI-powered therapy support.',
  openGraph: {
    title: 'Resources | Aitherapy',
    description:
      'Explore free guides, mental health tips, and expert insights from Aitherapy. Our resources help you build emotional resilience, improve well-being, and get the most out of AI-powered therapy support.',
  },
};

function ResourceCard({ title, url }: Resource) {
  return (
    <Link
      className="rounded-lg bg-white p-4 text-black! no-underline transition-all hover:bg-white/90"
      href={url}
      aria-label={title}
    >
      {title}
    </Link>
  );
}

export default function ResourcesPage() {
  return (
    <div className="bg-primary prose-headings:text-white p-8 text-white">
      <h1 className="text-center">Resources</h1>
      <p className="my-4 text-center text-balance">
        Discover practical guides, expert tips, and helpful insights to support
        your mental and emotional well-being. The Aitherapy Resources hub is
        your space for easy-to-use tools and compassionate guidance.
      </p>
      <section className="row-auto grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {resources.map(resource => (
          <ResourceCard
            title={resource.title}
            url={resource.url}
            key={resource.title}
          />
        ))}
      </section>
    </div>
  );
}
