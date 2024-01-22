import Image from "next/image";

import logo from "@/public/aitherapy-logo.svg";

interface TopbarProps {
  boxShadow: string;
}

const Topbar: React.FC<TopbarProps> = ({ boxShadow }) => {
  return (
    <header
      className="flex items-center justify-between px-global-x-xl pt-[2rem] fixed top-0 w-screen bg-white z-10"
      style={{ boxShadow }}
    >
      <div className="flex-1 flex justify-start items-center gap-4">
        <Image src={logo} alt="aitherapy logo" />
        <span className="text-[2rem] font-bold leading-[5.5rem]">
          <span className="text-primary">ai</span>
          <span>therapy</span>
        </span>
      </div>
      <div className="flex justify-end items-center gap-4">
        <button className="btn btn-primary btn-outline w-[10.5rem] h-12 py-[0.875rem] px-[2.3425rem] font-bold border-[1px] rounded-lg hover:!text-white">
          Login
        </button>
        <button className="btn btn-primary w-[10.5rem] h-12 py-[0.875rem] px-[2.3425rem] font-bold border-[1px] rounded-lg text-white">
          Try For Free
        </button>
      </div>
    </header>
  );
};

export default Topbar;
