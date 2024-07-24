'use client';
import useShadowOnScroll from '@hooks/useShadowOnScroll';

import Banner from '@components/Banner';
import Footer from '@components/Footer';
import Topbar from '@components/Topbar';

import FAQ from './sections/FAQ';
import Hero from './sections/Hero';
import Info from './sections/Info';
import UserReviews from './sections/UserReviews';

const LandingPage = () => {
  const { onScrollHandler, boxShadow } = useShadowOnScroll('bottom');

  // TODO: onScrollHandler not working
  return (
    <>
      <div className="max-w-screen scroll-smooth" onScroll={onScrollHandler}>
        <Topbar boxShadow={boxShadow} />
        <Hero />
        <Info />
        <UserReviews />
        <FAQ />
        <Footer />
      </div>
      <Banner />
    </>
  );
};

export default LandingPage;
