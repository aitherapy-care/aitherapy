'use client';
import Image from 'next/image';

import { motion } from 'framer-motion';

import WelcomeAnimation from '@components/WelcomeAnimation';

import logo from '@/public/aitherapy-logo.svg';

const Header = () => (
  <motion.header
    className="flex items-center gap-2"
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 4.5, duration: 0.5 }}
  >
    <Image src={logo} width={24} height={24} alt="aitherapy logo" />
    <span className="text-2xl font-bold md:text-3xl">
      <span className="text-primary">ai</span>
      <span>therapy</span>
    </span>
  </motion.header>
);

const PlanDescription = () => (
  <div className="hidden flex-col gap-2 md:flex">
    <span className="text-center font-semibold">
      Money-Back Guarantee:
      <br />
      You can request a refund at any time
      <br />
      during your subscription.
    </span>
  </div>
);

type SubscribeProps = {
  userEmail: string;
};

const Subscribe = ({ userEmail }: SubscribeProps) => {
  const stripeCheckoutDomain = '/api/stripe/checkout';

  return (
    <>
      <WelcomeAnimation />
      <main className="relative h-screen min-h-full w-screen overflow-auto">
        <motion.div className="flex h-full w-screen flex-col items-center justify-start gap-8 py-8 md:py-12 lg:gap-12 xl:justify-center">
          <Header />
          <div>
            <motion.span
              className="text-center text-2xl font-bold sm:leading-10 md:text-[2rem] md:leading-[4.5rem]"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.5, duration: 0.5 }}
            >
              Get Mental Health Support
            </motion.span>
            <motion.p
              className="text-center text-sm font-bold leading-10 md:text-[1.5rem] md:leading-[3.5rem]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 5 }}
            >
              Anytime, Anywhere
            </motion.p>
          </div>
          <div className="flex flex-col items-end justify-center gap-12 py-4 md:flex-row">
            <motion.form
              className="flex flex-col gap-4 rounded-3xl border-2 border-black bg-white px-4 py-6 lg:gap-8 lg:px-8 lg:py-12"
              action={stripeCheckoutDomain}
              method="POST"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 5.25 }}
            >
              <input type="hidden" name="email" value={userEmail} />
              <input type="hidden" name="plan" value="monthly" />
              <div className="flex flex-col gap-1">
                <span className="text-center text-lg font-bold lg:text-xl">
                  Monthly
                </span>
                <span className="text-center text-base line-through lg:text-lg">
                  $39/month
                </span>
                <span className="text-center text-xl font-bold lg:text-2xl">
                  $27/month
                </span>
              </div>
              <motion.button
                className="btn rounded-2xl bg-black px-16 text-base text-white hover:bg-slate-800 lg:text-lg"
                type="submit"
              >
                Start Free Trial
              </motion.button>
              <PlanDescription />
            </motion.form>
            <motion.form
              className="relative rounded-3xl border-2 border-primary bg-white"
              action={stripeCheckoutDomain}
              method="POST"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 5.55 }}
            >
              <input type="hidden" name="email" value={userEmail} />
              <input type="hidden" name="plan" value="annual" />
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1px] border-black bg-white px-6 text-sm font-bold lg:top-0 lg:text-base">
                BEST VALUE
              </div>
              <div className="w-full rounded-t-[18px] bg-primary py-3 text-center text-xl font-bold text-white lg:py-4 lg:text-3xl">
                SAVE 46%
              </div>
              <div className="flex flex-col gap-4 px-4 py-6 lg:gap-8 lg:px-8 lg:py-12">
                <div className="flex flex-col gap-1">
                  <span className="base:text-xl text-center text-lg font-bold">
                    Annual
                  </span>
                  <span className="text-center text-base line-through lg:text-lg">
                    $27/month
                  </span>
                  <span className="text-center text-xl font-bold lg:text-2xl">
                    $15/mo
                  </span>
                  <span className="text-center text-base lg:text-lg">
                    ($180 billed annually)
                  </span>
                </div>
                <motion.button
                  className="btn btn-primary rounded-2xl px-16 text-base text-white lg:text-lg"
                  type="submit"
                >
                  Start Free Trial
                </motion.button>
                <PlanDescription />
              </div>
            </motion.form>
            <motion.div
              className="flex flex-col gap-2 md:hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 5.85 }}
            >
              <span className="text-center font-semibold">
                Money-Back Guarantee:
                <br />
                You can request a refund at any time
                <br />
                during your subscription.
              </span>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </>
  );
};

export default Subscribe;
