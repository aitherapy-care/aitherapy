'use client';
import Topbar from './components/Topbar';
import useShadowOnScroll from './hooks/useShadowOnScroll';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Info from './sections/Info';
// import Pricing from './sections/Pricing';
import UserReviews from './sections/UserReviews';

const LandingPage = () => {
  const { onScrollHandler, boxShadow } = useShadowOnScroll('bottom');

  // TODO: onScrollHandler not working
  return (
    <div
      className="max-w-screen overflow-y-scroll scroll-smooth"
      onScroll={onScrollHandler}
    >
      <Topbar boxShadow={boxShadow} />
      <Hero />
      <Info />
      <UserReviews />
      {/* <Pricing /> */}
      <FAQ />
      <Footer />
    </div>
  );
};

export default LandingPage;
