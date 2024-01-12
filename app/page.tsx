import Topbar from "@/components/Topbar";

import Hero from "@/sections/Hero";
import Info from "@/sections/Info";
import UserReviews from "@/sections/UserReviews";
import Pricing from "@/sections/Pricing";
import FAQ from "@/sections/FAQ";
import Footer from "@/sections/Footer";

const LandingPage: React.FC = () => {
  return (
    <>
      <Topbar />
      <Hero />
      <Info />
      <UserReviews />
      <Pricing />
      <FAQ />
      <Footer />
    </>
  );
};

export default LandingPage;
