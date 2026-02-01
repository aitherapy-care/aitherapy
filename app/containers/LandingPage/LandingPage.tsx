// import Banner from '@components/Banner/Banner';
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
      {/* <Banner /> */}
      <Hero />
      <Info />
      <Value />
      <DeferredUserReviews />
      <FAQ />
      <Footer />
    </div>
  );
}
