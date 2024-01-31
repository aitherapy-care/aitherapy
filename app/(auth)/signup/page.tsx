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
        <input
          type="text"
          placeholder="Your Email Address"
          className="input h-12 text-sm md:h-12 md:text-base md:leading-6 input-bordered input-primary bg-input-bg w-full max-w-xs focus:outline-none shadow-md"
        />
        <input
          type="password"
          placeholder="Password"
          className="input h-12 text-sm md:h-12 md:text-base md:leading-6 input-bordered input-primary bg-input-bg w-full max-w-xs focus:outline-none shadow-md"
        />
      </div>
      <button className="btn btn-primary text-white" aria-label="Sign Up">
        Sign Up
      </button>
    </>
  );
};

export default Signup;
