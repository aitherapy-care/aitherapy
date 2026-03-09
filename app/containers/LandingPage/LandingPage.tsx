// import Banner from '@components/Banner/Banner';
import Link from 'next/link';

import Banner from '@components/Banner/Banner';
import Footer from '@components/Footer';
import VisitorTopbar from '@components/VisitorTopbar/VisitorTopbar';

import FAQ from './sections/FAQ';
import Hero from './sections/Hero';
import Info from './sections/Info';
import DeferredUserReviews from './sections/UserReviews/DeferredUserReviews';
import Value from './sections/Value/Value';

export default function LandingPage() {
  return (
    <div className="relative flex max-w-screen flex-col scroll-smooth">
      <VisitorTopbar />
      <Banner />
      <Hero />
      <Info />
      <Value />
      <DeferredUserReviews />
      <FAQ />
      <section className="px-global-x-sm flex flex-col items-center gap-4">
        <h2 className="text-2xl font-bold">
          Ready to take control of your emotions?
        </h2>
        <Link
          className="border-primary bg-primary mr-4 rounded-full border-2 px-3 py-1 text-center text-sm font-semibold text-white transition duration-300 ease-in-out hover:brightness-90 xl:mr-8 xl:px-4 xl:py-2 xl:text-base"
          href="/signup"
        >
          Start Free
        </Link>
      </section>
      <Footer />
    </div>
  );
}
