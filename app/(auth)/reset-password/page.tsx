"use client";
import { useRef } from "react";

import TextInput, { TextInputHandle } from "@/app/components/TextInput";

const ResetPassword = () => {
  const emailRef = useRef<TextInputHandle>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isEmailValid = emailRef.current?.checkValidity();

    if (!isEmailValid) {
      return;
    }
  };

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
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <TextInput
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
          type="email"
          required
        />
        <button
          className="btn btn-primary text-white max-w-[20rem]"
          aria-label="Send reset password link"
          type="submit"
        >
          Send
        </button>
      </form>
    </>
  );
};

export default ResetPassword;
