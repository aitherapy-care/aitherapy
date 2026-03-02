import type { Metadata } from 'next';
import Image from 'next/image';

import phoneImage from '@/public/auth/signin-phone.png';

export const metadata: Metadata = {
  title: 'Login | Work on Your Emotions',
  description:
    'Log in to your Faye account and continue your journey towards taking control of your life. Secure, private, and available 24/7.',
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex h-screen w-screen items-start justify-center py-4 md:items-center md:py-0">
      <div className="bg-primary bg-auth-decoration hidden h-full flex-1 items-center justify-center rounded-r-[20px] bg-auto bg-center bg-repeat md:flex">
        <Image
          priority
          src={phoneImage}
          alt="Faye welcoming back the user to their chat"
          className="h-[80%] w-auto"
          sizes="100vw"
          quality={100}
        />
      </div>
      <div className="flex max-h-full w-full flex-1 items-start justify-center overflow-y-auto md:w-[55vw] lg:items-center xl:grow-2">
        {children}
      </div>
    </section>
  );
}
