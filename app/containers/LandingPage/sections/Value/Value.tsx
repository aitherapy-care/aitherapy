import Image from 'next/image';

import affordableImage from '@public/landing-page/value/affordable.png';
import cbtImage from '@public/landing-page/value/cbt.png';
import memoryImage from '@public/landing-page/value/memory.png';
import securityImage from '@public/landing-page/value/security.png';

export default function Value() {
  return (
    <section className="sm:px-global-x-sm lg:px-global-x-lg xl:px-global-x-xl relative mb-8 flex flex-col items-center justify-center gap-5 bg-white px-4 py-12 md:py-16 lg:mb-20">
      <h2 className="text-center text-[2.25rem] leading-16 font-bold text-balance text-black md:text-[3rem] lg:text-[3.5rem]">
        When you have <span className="text-primary">Aitherapy</span> on your
        side
      </h2>
      <p className="text-center text-base font-normal text-balance text-black">
        Discover a safe way to get mental health support with powerful memory,
        HIPAA-aligned security, and evidence-based CBT guidance.
      </p>
      <div className="flex-col items-center justify-start lg:mt-2 lg:grid lg:grid-cols-3 lg:grid-rows-4 lg:items-stretch lg:justify-start lg:gap-4">
        <div className="col-[1/span_1] row-[1/span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#f7f6f3] pt-6">
            <div>
              <h1 className="text-center text-lg font-semibold">
                HIPAA-aligned security
              </h1>
              <p className="text-center text-sm font-medium">
                Your data stays safe and private.
              </p>
            </div>
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              sizes="(max-width: 1024px) 50vw, 33vw"
              quality={100}
              src={securityImage}
              alt="lock icon"
            />
          </div>
        </div>

        <div className="col-[2/span_1] row-[1/span_2] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-4/5"
              sizes="(max-width: 1024px) 50vw, 33vw"
              quality={100}
              src={memoryImage}
              alt="brain icon"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Powerful memory
              </h1>
              <p className="text-center text-sm font-medium">
                Remembers what matters to you.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[3/span_1] row-[1/span_3] rounded-md bg-white p-2">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffbf7] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:aspect-square lg:w-full"
              sizes="(max-width: 1024px) 50vw, 33vw"
              src={affordableImage}
              alt="wallet icon with a heart on it"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Affordable Pricing
              </h1>
              <p className="text-center text-sm font-medium">
                Mental health support that fits your budget.
              </p>
            </div>
          </div>
        </div>

        <div className="col-[1/span_2] row-[3/span_2] rounded-md bg-white p-2 lg:p-0">
          <div className="flex h-full w-full flex-col items-center justify-between rounded-md border border-black/10 bg-[#fffefd] pb-3">
            <Image
              className="aspect-auto w-1/2 lg:w-1/3"
              sizes="(max-width: 1024px) 50vw, 33vw"
              src={cbtImage}
              alt="book with a green check on one of its pages"
            />
            <div>
              <h1 className="text-center text-lg font-semibold">
                Built on Cognitive Behavioral Therapy.
              </h1>
              <p className="text-center text-sm font-medium">
                Inspired by proven methods from real therapy practice.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-primary col-[3/span_1] row-[4/span_1] mt-4 flex items-center justify-center rounded-md px-4 py-2 lg:mt-0 lg:px-2 lg:py-0">
          <p className="text-center text-base font-medium text-balance text-white">
            We’re just getting started. Even more powerful features are on the
            way.
          </p>
        </div>
      </div>
    </section>
  );
}
