import Image from 'next/image';

import logo from '@/public/aitherapy-logo.svg';

const Topbar: React.FC = () => {
  return (
    <nav className='flex items-center justify-between px-[5.25rem] py-12'>
      <div className="flex-1 flex justify-start items-center gap-4">
        <Image src={logo} alt='aitherapy logo' />
        <span className='text-[2rem] font-bold leading-[5.5rem]'>
          <span className='text-primary'>ai</span>
          <span>therapy</span>
        </span>
      </div>
      <div className="flex justify-end items-center gap-4">
      </div>
    </nav>
  )
};

export default Topbar;