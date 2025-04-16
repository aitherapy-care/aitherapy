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
    </div>
  );
};

export default LandingPage;
