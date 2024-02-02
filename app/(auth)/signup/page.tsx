"use client";
import { useRef } from "react";

import { useSearchParams } from "next/navigation";

import TextInput, { TextInputHandle } from "@/app/components/TextInput";

const Signup = () => {
  const searchParams = useSearchParams();

  const email = searchParams.get("email") || "";

  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isEmailValid || !isPasswordValid) {
      return;
    }
  };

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
      <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
        <TextInput
          ref={emailRef}
          placeholder="Your Email Address"
          name="Email address"
          value={email}
          type="email"
          required
        />
        <TextInput
          ref={passwordRef}
          placeholder="Password"
          name="Password"
          type="password"
          required
        />
        <button className="btn btn-primary text-white" aria-label="Sign Up">
          Sign Up
        </button>
      </form>
    </>
  );
};

export default Signup;
