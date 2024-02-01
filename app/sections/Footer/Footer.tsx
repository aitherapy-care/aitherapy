import Image from 'next/image';

import logoLight from '@/public/aitherapy-logo-light.svg'
import instagramIcon from '@/public/instagram-icon.svg';
import linkedinIcon from '@/public/linkedin-icon.svg';

const Footer = () => {
  return (
    <section className='mt-[6rem] lg:mt-[8.25rem] bg-primary w-screen py-16 md:py-32 lg:py-40 px-4 md:px-[4.75rem]'>
      <div className='flex w-full flex-col md:gap-[3.75rem] justify-start items-start border-b-[1px] border-[#414141] mb-10 pb-10 md:mb-20 md:pb-20'>
        <div className='flex items-center gap-4'>
          <Image src={logoLight} alt='' className='w-[33px] h-[27px] md:w-[43px] md:h-[35px]' />
          <h2 className='text-white text-[2rem] font-bold leading-[5.5rem] inline-block'>aitherapy</h2>
        </div>
        <div className='flex justify-between w-full'>
          <a className='text-white text-base md:text-[18px] md:leading-6 no-underline' href="mailto:support@aitherapy.com">support@aitherapy.com</a>
          <div className='flex items-center gap-10 md:gap-20'>
            <a href='https://www.instagram.com/aitherapy_/' target='_blank'><Image src={instagramIcon} alt='' className='w-5 h-5 md:h-6 md:w-6' /></a>
            <a href="#" target='_blank'><Image src={linkedinIcon} alt='' className='w-5 h-5 md:h-6 md:w-6' /></a>
          </div>
        </div>
      </div>
      <div className='flex flex-col items-start gap-4 sm:flex-row justify-between sm:items-center'>
        <span className=''>
          <span className='text-white self-start text-xs sm:text-sm md:text-base md:leading-6'>Copyright © {new Date().getFullYear()} aitherapy.</span>
          <span className='text-white self-start text-xs sm:text-sm md:text-base md:leading-6'>{" "}All rights reserved.</span>
        </span>
        <div className='flex justify-center items-center gap-2'>
          <a href='#' aria-label='Visit aitherapy on Instagram' className='no-underline text-white text-xs sm:text-sm mr-5 md:text-base md:leading-6 md:mr-10 lg:hover:underline transition-all'>Privacy Policy</a>
          <a href='#' aria-label='Visit aitherapy on LinkedIn' className='no-underline text-white text-xs sm:text-sm md:text-base md:leading-6 lg:hover:underline transition-all'>User Agreement</a>
        </div>
      </div>
    </section>
  );
};

export default Footer;