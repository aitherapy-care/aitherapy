import Image from 'next/image';
import Link from 'next/link';

import aitherapyLogo from '@/public/aitherapy-logo.svg';
import phoneImage from '@/public/auth-phone.svg';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen w-screen items-start justify-center py-[120px] md:items-center md:py-0">
      <div className="hidden h-full flex-1 items-center justify-center rounded-r-[20px] bg-primary bg-auth-decoration bg-auto bg-center bg-repeat md:flex">
        <Image
          priority
          src={phoneImage}
          alt="aitherapy communicating with a user on their phone"
          sizes="(max-width: 1024px) 26vw, (max-width: 1280px) 40vw, 50vw"
          className='h-[80%]'
          quality={100}
        />
      </div>
      <div className="flex w-full flex-1 items-center justify-center md:w-[55vw] xl:flex-grow-[2]">
        <div className="flex flex-col gap-6">
          <Link className="flex items-center justify-start gap-4" href='/'>
            <Image
              priority
              src={aitherapyLogo}
              alt="aitherapy logo"
              width={43}
              height={35}
            />
            <span className="text-2xl font-bold leading-[88px] md:text-[2rem]">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </Link>
          {children}
        </div>
      </div>
    </section>
  );
}
