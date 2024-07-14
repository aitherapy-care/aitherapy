'use client';
import Image from 'next/image';

import { motion } from 'framer-motion';

import welcomeBg from '@/public/welcome-bg.svg';

const WelcomeAnimation = () => (
  <motion.div
    className="absolute left-0 top-0 z-50 flex h-svh w-screen flex-col items-center justify-center bg-white"
    animate={{ opacity: 0, transitionEnd: { display: 'none' } }}
    transition={{ delay: 3, duration: 1.5 }}
  >
    <Image
      src={welcomeBg}
      fill
      alt="background image"
      className="object-cover object-center"
    />
    <motion.span
      className="text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[5.5rem]"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      Welcome to <span className="text-primary">ai</span>
      therapy!
    </motion.span>
    <motion.span
      className="text-sm leading-10 md:text-[1.5rem] md:leading-[5.5rem]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      Your Personal Mental Health Companion
    </motion.span>
  </motion.div>
);

export default WelcomeAnimation;
