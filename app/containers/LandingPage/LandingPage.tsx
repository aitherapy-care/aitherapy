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
      <div className='bg-primary z-10 w-full fixed bottom-0 text-white text-base md:text-2xl font-semibold text-center py-2'>&#127881;&nbsp;75% OFF Premium Plan -  Ends Monday!</div>
    </div>
  );
};

export default LandingPage;
