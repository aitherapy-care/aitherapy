"use client";
import Topbar from "@/components/Topbar";

import useShadowOnScroll from '@/hooks/useShadowOnScroll';

import Hero from "@/sections/Hero";
import Info from "@/sections/Info";
import UserReviews from "@/sections/UserReviews";
import Pricing from "@/sections/Pricing";
import FAQ from "@/sections/FAQ";
import Footer from "@/sections/Footer";

const LandingPage: React.FC = () => {
  const { onScrollHandler, boxShadow } = useShadowOnScroll();

  return (
    <div className='w-screen h-screen overflow-y-scroll scroll-smooth' onScroll={onScrollHandler}>
      <Topbar boxShadow={boxShadow} />
      <Hero />
      <Info />
      <UserReviews />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default LandingPage;
