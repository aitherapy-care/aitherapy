import Image from 'next/image';

import { motion } from 'framer-motion';

import aitherapyLogo from '@public/aitherapy-logo.svg';
import starImage from '@public/star.svg';

const FreemiumOverlay = () => (
  <motion.div
    className="absolute top-0 left-0 z-50 flex h-screen w-screen flex-col items-center gap-6 bg-white pt-4 lg:pt-12"
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.9 }}
    transition={{ duration: 1 }}
  >
    <span className="flex items-center justify-start gap-2">
      <Image src={aitherapyLogo} alt="aitherapy logo" />
      <span className="p-0 text-2xl font-bold">
        <span className="text-primary">ai</span>
        <span>therapy</span>
      </span>
    </span>
    <p className="text-2xl">Continue your session with aitherapy</p>
    <p className="text-2xl">
      Improve your mental health just in 7 days for free
    </p>
    <article className="bg-gray-light flex flex-col items-center justify-center gap-4 rounded-3xl p-4">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map(num => (
          <Image src={starImage} width={24} alt="star" key={`star-${num}`} />
        ))}
      </div>
      <p className="text-center">
        “Omg, so much better than other services I have tried.
        <br />
        Super helpful. Very responsive and validating”
      </p>
    </article>
  </motion.div>
);

export default FreemiumOverlay;
