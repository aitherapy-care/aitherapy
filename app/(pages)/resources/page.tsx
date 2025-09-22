import Link from 'next/link';

import resources from './resources.json';

type Resource = {
  url: string;
  title: string;
};

function ResourceCard({ title, url }: Resource) {
  return (
    <Link className="text-white no-underline bg-white rounded-lg p-4" href={url}>
      {title}
    </Link>
  );
}

export default function ResourcesPage() {
  return (
    <>
      <h1 className="text-center text-white">Resources</h1>
      <p className="text-white text-balance text-center my-4">
        Discover practical guides, expert tips, and helpful insights to support
        your mental and emotional well-being. The Aitherapy Resources hub is
        your space for easy-to-use tools and compassionate guidance.
      </p>
      <section className="grid grid-cols-4 gap-4 row-auto">
        {resources.map(resource => (
          <ResourceCard
            title={resource.title}
            url={resource.url}
            key={resource.title}
          />
        ))}
      </section>
    </>
  );
}
