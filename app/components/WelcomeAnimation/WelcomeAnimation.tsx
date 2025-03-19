'use client';
import Image from 'next/image';

import { motion } from 'framer-motion';

import welcomeBg from '@/public/welcome-bg.svg';

type WelcomeAnimationProps = {
  removeBackground?: boolean;
};

const WelcomeAnimation = ({
  removeBackground = false,
}: WelcomeAnimationProps) => (
  <motion.div
    className={`fixed left-0 top-0 bottom-0 right-0 ${removeBackground ? 'z-50' : '-z-50'} flex h-svh min-h-full max-h-svh overflow-hidden w-screen flex-col items-center justify-center bg-white`}
    animate={
      removeBackground && { opacity: 0, transitionEnd: { display: 'none' } }
    }
    transition={removeBackground ? { delay: 4, duration: 1.5 } : {}}
  >
    <Image
      src={welcomeBg}
      fill
      alt="welcome background image"
      className="object-cover object-center"
    />
    <motion.span
      className="text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[5.5rem]"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: [0, 1, 1, 0], y: [-50, 0, 0, 0] }}
      transition={{ duration: 4, times: [0, 0.15, 0.75, 1] }}
    >
      Welcome to <span className="text-primary">ai</span>
      therapy!
    </motion.span>
    <motion.span
      className="text-sm leading-10 md:text-[1.5rem] md:leading-[5.5rem]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: [0, 1, 1, 0], y: [100, 0, 0, 0] }}
      transition={{ delay: 0.5, duration: 4, times: [0, 0.3, 0.75, 1] }}
    >
      Your Personal Mental Health Companion
    </motion.span>
  </motion.div>
);

export default WelcomeAnimation;
