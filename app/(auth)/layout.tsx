import Image from "next/image";

import phoneImage from "@/public/auth-phone.svg";
import aitherapyLogo from "@/public/aitherapy-logo.svg";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-screen h-screen flex items-start py-[120px] md:py-0 md:items-center justify-center">
      <div className="h-full flex-1 rounded-r-[20px] bg-primary bg-auth-decoration bg-repeat bg-auto bg-center hidden md:flex justify-center items-center">
        <Image
          priority
          src={phoneImage}
          alt="aitherapy communicating with a user on their phone"
          sizes="(max-width: 1024px) 26vw, (max-width: 1280px) 40vw, 50vw"
          className="max-w-4/5"
        />
      </div>
      <div className="w-full md:w-[55vw] flex-1 xl:flex-grow-[2] flex justify-center items-center">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-start gap-4">
            <Image
              priority
              src={aitherapyLogo}
              alt="aitherapy logo"
              width={43}
              height={35}
            />
            <span className="text-2xl leading-[88px] md:text-[2rem] font-bold">
              <span className="text-primary">ai</span>
              <span>therapy</span>
            </span>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
