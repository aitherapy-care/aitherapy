import TextInput from '@/app/components/TextInput';

const ResetPassword = () => {
  return (
    <>
      <div className="flex flex-col items-start">
        <h1 className="text-xl leading-normal font-medium md:text-[1.5rem]">
          Reset Your Password
        </h1>
        <h2 className="text-light-text text-[14px] leading-6 -tracking-[0.28px] max-w-[20rem] lg:max-w-none">
          We will send you an email for you to reset your
          <br className="hidden lg:block" /> password. Please enter your email
          adress.
        </h2>
      </div>
      <div className="flex flex-col">
        <TextInput placeholder="Your Email Address" />
      </div>
      <div className="flex flex-col">
        <button
          className="btn btn-primary text-white max-w-[20rem]"
          aria-label="Send reset password link"
        >
          Send
        </button>
      </div>
    </>
  );
};

export default ResetPassword;
