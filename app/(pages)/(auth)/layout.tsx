import Image from 'next/image';

import phoneImage from '@/public/auth-phone.png';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen w-screen items-start justify-center py-4 md:items-center md:py-0">
      <div className="hidden h-full flex-1 items-center justify-center rounded-r-[20px] bg-primary bg-auth-decoration bg-auto bg-center bg-repeat md:flex">
        <Image
          priority
          src={phoneImage}
          alt="AI therapy session with a virtual therapist"
          className="h-[60%] w-auto lg:h-[80%]"
          sizes="100vw"
          quality={100}
        />
      </div>
      <div className="flex max-h-full w-full flex-1 items-start justify-center overflow-y-auto md:w-[55vw] lg:items-center xl:flex-grow-[2]">
        {children}
      </div>
    </section>
  );
}
