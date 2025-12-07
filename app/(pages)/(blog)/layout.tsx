import { ReactNode } from 'react';

import type { Metadata } from 'next';
import Link from 'next/link';

import FAQ from '@containers/LandingPage/sections/FAQ';
import UserReviews from '@containers/LandingPage/sections/UserReviews';

import Footer from '@components/Footer';
import VisitorTopbar from '@components/VisitorTopbar/VisitorTopbar';

export const metadata: Metadata = {
  title: 'AI Therapy Blog | Expert Insights on Mental Health & AI',
  description:
    'Discover how AI therapy is shaping mental health. Get expert insights on AI therapy, emotional well-being, digital counseling, and self-help strategies.',
  openGraph: {
    title: 'AI Therapy Blog | Expert Insights on Mental Health & AI',
    description:
      'Discover how AI therapy is shaping mental health. Get expert insights on AI therapy, emotional well-being, digital counseling, and self-help strategies.',
  },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <VisitorTopbar />
      <main className="pt-32">
        <article className="prose xl:prose-lg prose-headings:leading-9 prose-h1:mb-2 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-[20px] prose-h2:font-semibold prose-h3:text-[16px] prose-h3:font-semibold prose-a:text-primary prose-img:mb-0 prose-img:mt-0 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl mb-12 px-4 md:max-w-none">
          {children}
        </article>
        <section className="mb-8 flex w-screen flex-col items-center justify-center gap-4">
          <p className="text-primary text-center text-[20px] leading-8 font-bold md:text-[40px] md:leading-[64px]">
            Have you talked to Aitherapy yet?
          </p>
          <Link
            href="/free"
            className="border-primary bg-primary rounded-full border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
          >
            Start Talking!
          </Link>
          <div className="flex flex-col items-center justify-center gap-2 text-[14px] font-semibold">
            <p>It&apos;s Free, Forever!</p>
            <p>No Signup Required to Try!</p>
          </div>
        </section>
        <UserReviews />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
