import type { Metadata } from 'next';
import Link from 'next/link';

import therapyTypes from './therapyTypes.json';

type TherapyType = {
  title: string;
  slug: string;
};

type TherapyCategory = {
  title: string;
  description: string;
  types: TherapyType[];
};

export const metadata: Metadata = {
  title: 'Types of Therapy | Aitherapy',
  description:
    'Discover different types of therapy, from Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT) to EMDR, couples therapy, and more. Learn which approach might be right for you.',
  openGraph: {
    title: 'Types of Therapy | Aitherapy',
    description:
      'Discover different types of therapy, from Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT) to EMDR, couples therapy, and more. Learn which approach might be right for you.',
    url: 'https://aitherapy.care/therapy-types',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Types of Therapy | Aitherapy',
    description:
      'Discover different types of therapy, from Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT) to EMDR, couples therapy, and more. Learn which approach might be right for you.',
  },
};

function TherapyTypeCard({ title, slug }: TherapyType) {
  return (
    <Link
      className="rounded-lg bg-white p-4 text-black! no-underline transition-all hover:bg-white/90"
      aria-label={title}
      href={`/types-of-therapy/${slug}`}
    >
      {title}
    </Link>
  );
}

function TherapyCategory({ title, description, types }: TherapyCategory) {
  return (
    <>
      <h2>{title}</h2>
      <p>{description}</p>
      <section className="row-auto grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {types.map(type => (
          <TherapyTypeCard
            slug={type.slug}
            title={type.title}
            key={type.slug}
          />
        ))}
      </section>
    </>
  );
}

export default function TypesOfTherapy() {
  return (
    <div className="bg-primary prose-headings:text-white p-8 text-white">
      <h1 className="text-center">Types of Therapy</h1>
      <p className="my-4 text-center text-balance">
        Therapy comes in many forms, and each approach can offer unique benefits
        depending on your needs, goals, and preferences. While all types of
        therapy share the goal of improving mental and emotional well-being, the
        methods and techniques can vary widely. Below you’ll find an overview of
        the most common approaches, with links to explore each one in more
        detail.
      </p>
      <section className="py-8">
        {therapyTypes.categories.map(category => (
          <TherapyCategory
            title={category.title}
            description={category.description}
            key={category.title}
            types={category.types}
          />
        ))}
      </section>
    </div>
  );
}
