import type { Metadata } from 'next';
import Link from 'next/link';

import FAQ from '@containers/LandingPage/sections/FAQ';
import UserReviews from '@containers/LandingPage/sections/UserReviews';

import Footer from '@components/Footer';
import Topbar from '@components/Topbar';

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

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Topbar />
      <main className="pt-32">
        <article className="bg-primary py-8 prose prose-headings:leading-9 prose-h1:mb-2 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-[20px] prose-h2:font-semibold prose-h3:text-[16px] prose-h3:font-semibold prose-a:text-primary prose-img:mb-0 prose-img:mt-0 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl mb-12 px-4 md:max-w-none">
          {children}
        </article>
        <section className="mb-8 flex w-screen flex-col items-center justify-center gap-4">
          <p className="text-primary text-center text-[20px] font-bold leading-8 md:text-[40px] md:leading-[64px]">
            Have you talked to Aitherapy yet?
          </p>
          <Link
            href="/free"
            className="border-primary bg-primary rounded-lg border-2 px-2 py-2 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:px-4 xl:text-base"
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
