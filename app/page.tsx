'use client';
import { useEffect } from 'react';

import { useRouter } from 'next/navigation';
import { useCookies } from 'next-client-cookies';

import { onAuthStateChanged } from '@lib/firebase/auth';
import { getIsUserSubscribed } from '@lib/utils';

import Footer from './components/Footer';
import Topbar from './components/Topbar';
import useShadowOnScroll from './hooks/useShadowOnScroll';
import FAQ from './sections/FAQ';
import Hero from './sections/Hero';
import Info from './sections/Info';
import UserReviews from './sections/UserReviews';

const LandingPage = () => {
  const router = useRouter();

  const cookies = useCookies();

  useEffect(() => {
    onAuthStateChanged(user => {
      if (!user || !user.email) {
        return;
      }
  
      router.push('/home');
      cookies.set('ait_authenticated', user.uid, {
        sameSite: "Lax",
        secure: true,
      });
      cookies.set('ait_user_email', user.email!, {
        sameSite: "Lax",
        secure: true,
      });
    });
  }, [cookies, router]);

  const { onScrollHandler, boxShadow } = useShadowOnScroll('bottom');

  // TODO: onScrollHandler not working
  return (
    <div className="max-w-screen scroll-smooth" onScroll={onScrollHandler}>
      <Topbar boxShadow={boxShadow} />
      <Hero />
      <Info />
      <UserReviews />
      <FAQ />
      <Footer />
    </div>
  );
};

export default LandingPage;
