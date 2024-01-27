import Image from 'next/image';

import bgImage from '@/public/aitherapy-bg.svg';
import phoneImage from '@/public/info-phone.svg';

const Info = () => {
  return (
    <section className='bg-primary px-4 sm:px-global-x-sm lg:px-global-x-lg 2xl:px-global-x-xl flex items-center relative gap-[5rem] my-[5rem] h-[30rem]'>
      <ul className='timeline timeline-vertical text-white [&>li]:flex [&>li]:mb-4'>
        <li>
          <div className='timeline-middle mr-5'>
            <span className='w-4 h-4 border-2 border-white rounded-lg inline-block'></span>
          </div>
          <div className='timeline-end'>
            <p className='text-[18px] leading-5 mb-1'>Start your journey with <b>aitherapy</b> today.</p>
          </div>
        </li>
        <li>
          <hr className='bg-white !w-[2px] !h-[5rem] mr-7 ml-[7px]' />
          <div className='timeline-end'>
            <p className='text-base leading-6'><span className='font-semibold'>Create a Free Account</span> today!</p>
          </div>
        </li>
        <li>
          <div className='timeline-middle mr-5'>
            <span className='w-4 h-4 border-2 border-white rounded-lg inline-block'></span>
          </div>
          <div className='timeline-end'>
            <p className='text-[18px] leading-5 mb-1'>Get help anywhere, anytime</p>
          </div>
        </li>
        <li>
          <div className='timeline-end ml-10'>
            <p className='text-base leading-6'>Use it anywhere and anytime easily.</p>
          </div>
        </li>
      </ul>
      <Image src={phoneImage} alt='aitherapy communicating with a user on their phone' sizes='20vw' className='absolute left-[45vw] bottom-0 md:left-[55vw]' />
      <Image src={bgImage} alt='' className='absolute left-[72vw] top-[8rem] md:left-[68vw]' />
    </section>
  );
};

export default Info;
