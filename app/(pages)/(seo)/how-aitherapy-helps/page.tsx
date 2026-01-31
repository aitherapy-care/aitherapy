import type { ReactNode } from 'react';

import type { Metadata } from 'next';
import Link from 'next/link';

import {
  BriefcaseBusiness,
  GraduationCap,
  HandHeart,
  Medal,
} from 'lucide-react';

import categories from './howAitherapyHelps.json';

export const metadata: Metadata = {
  title:
    'How Faye Helps — Discover the Benefits of AI Mental Wellness Support',
  description:
    'Learn how Faye helps students, professionals, parents, and athletes manage stress, build resilience, and stay mentally strong. Explore real ways Faye supports emotional wellbeing for every kind of mind.',
  openGraph: {
    title:
      'How Faye Helps — Discover the Benefits of AI Mental Wellness Support',
    description:
      'Learn how Faye helps students, professionals, parents, and athletes manage stress, build resilience, and stay mentally strong. Explore real ways Faye supports emotional wellbeing for every kind of mind.',
    url: 'https://talktofayeai.com/how-aitherapy-helps',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'How Faye Helps — Discover the Benefits of AI Mental Wellness Support',
    description:
      'Learn how Faye helps students, professionals, parents, and athletes manage stress, build resilience, and stay mentally strong. Explore real ways Faye supports emotional wellbeing for every kind of mind.',
  },
};

const categoryNames = {
  students: 'Students',
  professionals: 'Professionals',
  caregivers: 'Teachers & Caregivers',
  athletes_and_performers: 'Athletes & Performers',
};

const categoryIcons: Record<keyof typeof categories, ReactNode> = {
  students: <GraduationCap className="mr-2 text-white" />,
  professionals: <BriefcaseBusiness className="mr-2 text-white" />,
  caregivers: <HandHeart className="mr-2 text-white" />,
  athletes_and_performers: <Medal className="mr-2 text-white" />,
};

function Category({ category }: { category: keyof typeof categories }) {
  return (
    <section key={category} className="flex flex-col gap-2">
      <h2 className="inline-flex items-center">
        {categoryIcons[category]}
        {categoryNames[category]}
      </h2>
      {categories[category].map(article => (
        <Link key={article.slug} href={`/how-aitherapy-helps/${article.slug}`}>
          {article.title}
        </Link>
      ))}
    </section>
  );
}

export default function HowAitherapyHelps() {
  return (
    <div className="bg-primary prose-headings:text-white prose-strong:text-white prose-a:text-white p-8 text-white">
      <h1 className="text-center">How Faye Helps</h1>
      <p className="my-4 text-center text-balance">
        Faye helps people from all walks of life manage stress, improve
        focus, and strengthen their mental wellbeing. Whether you&apos;re
        studying for exams, handling workplace pressure, caring for loved ones,
        or training to perform at your best, Faye gives you practical,
        science-based tools to build confidence, calm, and clarity.{' '}
        <strong>Anytime and anywhere</strong> you need them.
      </p>
      <p className="text-center text-balance">
        Here&apos;s how Faye supports people in different walks of life,
        offering practical guidance and mental wellness tools for every role and
        challenge :
      </p>
      <section className="flex w-full flex-col items-start p-8">
        {(Object.keys(categories) as (keyof typeof categoryNames)[]).map(
          category => (
            <Category key={category} category={category} />
          ),
        )}
      </section>
    </div>
  );
}
