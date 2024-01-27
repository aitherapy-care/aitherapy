import Image from 'next/image';

import logoLight from '@/public/aitherapy-logo-light.svg'
import instagramIcon from '@/public/instagram-icon.svg';
import linkedinIcon from '@/public/linkedin-icon.svg';

const Footer = () => {
  return (
    <section className='mt-[8.25rem] bg-primary w-screen py-40 px-[4.75rem]'>
      <div className='flex w-full flex-col gap-[3.75rem] justify-start items-start border-b-[1px] border-[#414141] mb-20 pb-20'>
        <div className='flex gap-4'>
          <Image src={logoLight} alt='' />
          <span className='text-white text-[2rem] font-bold leading-[5.5rem]'>aitherapy</span>
        </div>
        <div className='flex justify-between w-full'>
          <a className='text-white text-[18px] leading-6 no-underline' href="mailto:support@aitherapy.com">support@aitherapy.com</a>
          <div className='flex gap-20'>
            <a href='https://www.instagram.com/aitherapy_/' target='_blank'><Image src={instagramIcon} alt='' /></a>
            <a href="#" target='_blank'><Image src={linkedinIcon} alt='' /></a>
          </div>
        </div>
      </div>
      <span className='text-white text-base leading-6 mr-40'>© {new Date().getFullYear()} aitherapy</span>
      <a href='#' className='no-underline text-white text-base leading-6 mr-10'>Privacy Policy</a>
      <a href='#' className='no-underline text-white text-base leading-6'>User Agreement</a>
    </section>
  );
};

export default Footer;