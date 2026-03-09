'use client';

import { useRef } from 'react';

import { useRouter } from 'next/navigation';

import { ArrowRight } from 'lucide-react';

import TextInput, { TextInputHandle } from '@components/TextInput';

const EmailInput = () => {
  const inputRef = useRef<TextInputHandle>(null);

  const router = useRouter();

  const handleCTASubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!inputRef.current?.checkValidity()) {
      return;
    }

    router.push(`/signup?email=${inputRef.current?.getValue()}`);
  };

  return (
    <form
      className="flex w-full max-w-80 items-center gap-4"
      onSubmit={handleCTASubmit}
    >
      <TextInput
        type="email"
        required
        fullWidth
        placeholder="Your Email Address"
        name="Email address"
        ref={inputRef}
      />
      <button
        className="btn btn-circle btn-outline btn-primary btn-md"
        aria-label="Sign Up"
        type="submit"
      >
        <ArrowRight className="text-lg md:text-xl" />
      </button>
    </form>
  );
};

export default EmailInput;
