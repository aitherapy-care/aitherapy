import Image from 'next/image';
import Link from 'next/link';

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
      <Link
        className="self-center"
        href="https://theresanaiforthat.com/ai/aitherapy/?ref=featured&v=2745526"
        target="_blank"
        rel="nofollow"
      >
        <Image
          alt="TAAFT logo"
          width={300}
          height={0}
          src="https://media.theresanaiforthat.com/featured-on-taaft.png?width=600"
        />
      </Link>
      <Footer />
    </div>
  );
}
