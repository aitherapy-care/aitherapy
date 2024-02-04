"use client";
import { useEffect, useRef } from "react";

import { useSearchParams, useRouter } from "next/navigation";

import {
  signUpUserWithEmailAndPassword,
  onAuthStateChanged,
} from "@/app/lib/firebase/auth";

import TextInput, { TextInputHandle } from "@/app/components/TextInput";

const Signup = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email") || "";

  const emailRef = useRef<TextInputHandle>(null);
  const passwordRef = useRef<TextInputHandle>(null);

  useEffect(() => {
    onAuthStateChanged((user) => {
      if (user) {
        router.push("/home");
      }
    });
  }, [router]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailValue = emailRef.current?.getValue();
    const passwordValue = passwordRef.current?.getValue();

    if (!emailValue || !passwordValue) {
      return;
    }

    const isEmailValid = emailRef.current?.checkValidity();
    const isPasswordValid = passwordRef.current?.checkValidity();

    if (!isEmailValid || !isPasswordValid) {
      return;
    }

    signUpUserWithEmailAndPassword(emailValue, passwordValue);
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
