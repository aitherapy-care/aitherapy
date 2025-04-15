import Link from 'next/link';

import Footer from '@components/Footer';
import Topbar from '@components/Topbar';

import FAQ from './sections/FAQ';
import Hero from './sections/Hero';
import Info from './sections/Info';
import UserReviews from './sections/UserReviews';

const LandingPage = () => {
  return (
    <div className="max-w-screen relative scroll-smooth">
      <Topbar />
      <Hero />
      <Info />
      <UserReviews />
      <FAQ />
      <Footer />
      <Link
        href="/signup"
        className="fixed bottom-0 z-10 w-full bg-primary py-2 text-center text-base font-semibold text-white md:text-2xl"
      >
        &#127881;&nbsp;75% OFF Premium Plan - Ends Tuesday!
      </Link>
    </div>
  );
};

export default LandingPage;
