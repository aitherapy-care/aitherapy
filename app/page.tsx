'use client';
import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { onAuthStateChanged } from '@lib/firebase/auth';

import Footer from './components/Footer';
import Topbar from './components/Topbar';
import useShadowOnScroll from './hooks/useShadowOnScroll';
import FAQ from './sections/FAQ';
import Hero from './sections/Hero';
import Info from './sections/Info';
// import Pricing from './sections/Pricing';
import UserReviews from './sections/UserReviews';

const LandingPage = () => {
  const router = useRouter();

  useEffect(() => {
    onAuthStateChanged(user => {
      if (user) {
        router.push('/home');
      }
    });
  }, [router]);

  const { onScrollHandler, boxShadow } = useShadowOnScroll('bottom');

  // TODO: onScrollHandler not working
  return (
    <div className="max-w-screen scroll-smooth" onScroll={onScrollHandler}>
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
