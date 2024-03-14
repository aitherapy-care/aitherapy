'use client';
import React, { useEffect, useState } from 'react';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCookies } from 'next-client-cookies';

import { motion } from 'framer-motion';

import logo from '@/public/aitherapy-logo.svg';
import subscribeBg from '@/public/welcome-bg.svg';

const Subscribe = () => {
  const router = useRouter();

  const cookies = useCookies();

  // useEffect(() => {
  //   if (cookies.get('ait_authenticated')) {
  //     return;
  //   }
  //   router.push('/signin');
  // }, [cookies, router]);

  return (
    <main className="h-screen w-screen overflow-hidden">
      <motion.div className="absolute left-0 top-0 flex h-svh w-screen flex-col items-center justify-start md:justify-center gap-8 lg:gap-12 pt-global-x-lg md:pb-global-x-xl md:pt-global-x-sm lg:pt-global-x-xl">
        <Image
          src={subscribeBg}
          fill
          alt="background image"
          className="-z-10 object-cover object-center"
        />
        <motion.header
          className="flex items-center gap-2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image src={logo} width={24} height={24} alt="aitherapy logo" />
          <span className="text-2xl font-bold md:text-3xl">
            <span className="text-primary">ai</span>
            <span>therapy</span>
          </span>
        </motion.header>
        <div>
          <motion.span
            className="text-center text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[4.5rem]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Get Mental Health Support
          </motion.span>
          <motion.p
            className="text-center text-sm font-bold leading-10 md:text-[1.5rem] md:leading-[5.5rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Anytime, Anywhere
          </motion.p>
        </div>
        <div className="flex items-end justify-center gap-12 flex-col md:flex-row">
          <motion.div
            className="flex flex-col gap-4 lg:gap-8 rounded-3xl border-2 border-black bg-white px-4 lg:px-8 py-6 lg:py-12"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            <div className="flex flex-col gap-1">
              <span className="text-center text-lg lg:text-xl font-bold">Monthly</span>
              <span className="text-center text-base lg:text-lg line-through">
                $30/month
              </span>
              <span className="text-center text-xl lg:text-2xl font-bold">$27/month</span>
            </div>
            <motion.button className="btn bg-black px-16 text-white hover:bg-slate-800">
              Start Free Trial
            </motion.button>
            <div className="flex-col gap-2 hidden lg:flex">
              <span className="text-center font-semibold">
                Join our growing community
                <br />
                and reach mental health support.
                <br />
                Anytime, Anywhere.
              </span>
            </div>
          </motion.div>
          <motion.div
            className="relative rounded-3xl border-2 border-primary bg-white"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.05 }}
          >
            <div className="absolute left-1/2 -top-1 lg:top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1px] border-black bg-white px-6 font-bold text-sm lg:text-base">
              BEST VALUE
            </div>
            <div className="w-full rounded-t-[20px] bg-primary py-3 lg:py-4 text-center text-xl lg:text-3xl font-bold text-white">
              SAVE 46%
            </div>
            <div className="flex flex-col gap-4 lg:gap-8 px-4 lg:px-8 py-6 lg:py-12">
              <div className="flex flex-col gap-1">
                <span className="text-center text-lg base:text-xl font-bold">Annual</span>
                <span className="text-center text-base lg:text-lg line-through">
                  $22/month
                </span>
                <span className="text-center text-xl lg:text-2xl font-bold">
                  $16.42/mo
                </span>
                <span className="text-center text-base lg:text-lg">
                  ($197 billed annually)
                </span>
              </div>
              <motion.button className="btn btn-primary px-16 text-white">
                Start Free Trial
              </motion.button>
              <div className="flex-col gap-2 hidden lg:flex">
                <span className="text-center font-semibold">
                  Join our growing community
                  <br />
                  and reach mental health support.
                  <br />
                  Anytime, Anywhere.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
};

export default Subscribe;
