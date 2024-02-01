import TextInput from '@/app/components/TextInput';

const Signup = () => {
  return (
    <>
      <div className="flex flex-col items-start">
        <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
          Sign Up
        </h1>
        <h2 className="text-light-text text-[14px] leading-6 -tracking-[0.28px]">
          Start your journey today.
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        <TextInput placeholder="Your Email Address" />
        <TextInput placeholder="Password" />
      </div>
      <button className="btn btn-primary text-white" aria-label="Sign Up">
        Sign Up
      </button>
    </>
  );
};

export default Signup;
