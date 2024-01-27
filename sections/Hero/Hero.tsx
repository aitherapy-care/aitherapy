import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";

import heroImage from "@/public/hero-image.svg";
import secureIcon from "@/public/secure.svg";
import verifiedIcon from "@/public/verified.svg";

const Hero = () => {
  return (
    <main className='flex flex-col items-stretch mt-[10rem] px-global-x-md lg:px-global-x-lg 2xl:px-global-x-xl py-global-y gap-[8.5rem] h-screen'>
      <header className="flex items-center justify-between">
        <div className="flex flex-col justify-center items-start">
          <h1 className="text-[2.5rem] font-bold inline-block">
            Mental Health Support at
            <br /> Your Fingertips
          </h1>
          <p className="text-2xl leading-[4rem]">Create a free account today.</p>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Your Email Address"
              className="input input-bordered input-primary bg-input-bg w-full max-w-xs focus:outline-none"
            />
            <button className="btn btn-circle btn-outline btn-primary w-[3rem]" aria-label='Signup'>
              <FontAwesomeIcon className='text-xl' icon={faArrowRightLong}></FontAwesomeIcon>
            </button>
          </div>
        </div>
        <Image
          src={heroImage}
          alt=""
          // sizes="30vw"
          className="w-[30vw] h-auto"
          width={550}
          height={265}
          priority
        />
      </header>
      <div className='self-center rounded-3xl border-[1px] border-primary bg-infobox-bg flex p-8 gap-8 max-w-[60rem]'>
        <div className="rounded-3xl border-[1px] border-primary p-5 flex items-center gap-4 flex-1">
          <Image src={secureIcon} alt='' />
          <article>
            <header>
              <h2 className='text-base leading-5 font-semibold text-dark-text mb-[6px]'>Private and Secure</h2>
            </header>
            <p className='text-xs leading-6 text-light-text'>Keeping conversations private and safe 
            is our top priority. We will never sell or share users&apos; data for 
            advertising or marketing purposes.</p>
          </article>
        </div>
        <div className="rounded-3xl border-[1px] border-border-dark p-5 flex items-center gap-4 flex-1">
          <Image src={verifiedIcon} alt='' />
          <article>
            <header>
              <h2 className='text-base leading-5 font-semibold text-dark-text mb-[6px]'>Clinically Validated</h2>
            </header>
            <p className='text-xs leading-6 text-light-text'>aitherapy is designed based on the latest 
            research available in the mental health field to provide users with the most effective solutions.</p>
          </article>
        </div>
      </div>
    </main>
  );
};

export default Hero;
