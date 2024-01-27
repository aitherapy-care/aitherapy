import Image from "next/image";

import bgImage from "@/public/aitherapy-bg.svg";
import phoneImage from "@/public/info-phone.svg";

const Info = () => {
  return (
    <section className="bg-primary px-4 py-8 gap-8 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl flex flex-col-reverse lg:flex-row items-center relative lg:gap-[5rem] lg:my-[5rem] lg:h-[30rem]">
      <ul className="timeline timeline-vertical text-white [&>li]:flex [&>li]:mb-4">
        <li>
          <div className="timeline-middle mr-5">
            <span className="w-4 h-4 border-2 border-white rounded-lg inline-block"></span>
          </div>
          <div className="timeline-end">
            <p className="text-sm md:text-[18px] md:leading-5 mb-1">
              Start your journey with <b>aitherapy</b> today.
            </p>
          </div>
        </li>
        <li>
          <hr className="bg-white !w-[2px] !h-[5rem] mr-7 ml-[7px]" />
          <div className="timeline-end">
            <p className="text-sm md:text-base md:leading-6">
              <span className="font-semibold">Create a Free Account</span>{" "}
              today!
            </p>
          </div>
        </li>
        <li>
          <div className="timeline-middle mr-5">
            <span className="w-4 h-4 border-2 border-white rounded-lg inline-block"></span>
          </div>
          <div className="timeline-end">
            <p className="text-sm md:text-[18px] md:leading-5 mb-1">
              Get help anywhere, anytime
            </p>
          </div>
        </li>
        <li>
          <div className="timeline-end ml-10">
            <p className="text-sm md:text-base md:leading-6">
              Use it anywhere and anytime easily.
            </p>
          </div>
        </li>
      </ul>
      <Image
        src={phoneImage}
        sizes="30vw"
        alt="aitherapy communicating with a user on their phone"
        className="width-[30%] h-auto relative lg:absolute lg:bottom-0 lg:left-[55vw]"
      />
      <Image
        src={bgImage}
        alt=""
        className="absolute bottom-0 -right-[30%] sm:-right-[6%] sm:top-16 lg:top-[8rem]"
      />
    </section>
  );
};

export default Info;
