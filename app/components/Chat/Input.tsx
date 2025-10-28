'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import useScreenSize from '@hooks/useScreenSize';

import sendIcon from '@public/home/send-chat.svg';
import sendIconDisabled from '@public/home/send-chat-disabled.svg';

type InputProps = {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onChange?: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => void;
  isDisabled?: boolean;
};

const Input = forwardRef<HTMLTextAreaElement, InputProps>(
  ({ onChange, onSubmit, isDisabled }, ref) => {
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);
    const [input, setInput] = useState('');

    const formRef = useRef<HTMLFormElement>(null);

    const screenSize = useScreenSize();

    const isLargeScreen = screenSize.width >= 768;

    useEffect(() => {
      setIsButtonDisabled(isDisabled || input.trim().length === 0);
    }, [input, isDisabled]);

    const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(event.currentTarget.value);
      onChange?.(event);
      event.currentTarget.style.height = '1px';
      console.log(
        'event.currentTarget.scrollHeight :>> ',
        event.currentTarget.scrollHeight,
      );
      event.currentTarget.style.height =
        (isLargeScreen ? 18 : 4) + event.currentTarget.scrollHeight + 'px';
    };

    const handleKeydown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (
        event.shiftKey ||
        isButtonDisabled ||
        isDisabled ||
        !(event.key === 'Enter')
      )
        return;

      event.preventDefault();

      formRef.current?.requestSubmit();
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      if (isDisabled) return;

      event.preventDefault();
      onSubmit(event);

      setInput('');
    };

    return (
      <form ref={formRef} onSubmit={handleSubmit} className="w-full">
        <div className="relative h-full w-full">
          <textarea
            ref={ref}
            disabled={isDisabled}
            name="message"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeydown}
            placeholder="Message Aitherapy..."
            className="textarea focus:border-primary relative h-[50px] max-h-[16vh] w-full resize-none rounded-lg bg-white pr-16 text-base outline-0! focus:outline-hidden focus:outline-0! disabled:border-gray-300 disabled:bg-white disabled:outline-hidden disabled:outline-0! md:h-16 md:pr-20 md:text-base"
          ></textarea>
          <button
            className={`btn btn-circle btn-ghost btn-sm md:btn-md absolute right-2 bottom-4 border-none p-1 pl-2 hover:bg-slate-100 md:right-6 ${isButtonDisabled ? 'btn-disabled' : ''}`}
            type="submit"
            disabled={isButtonDisabled}
          >
            <Image
              src={isButtonDisabled ? sendIconDisabled : sendIcon}
              className="h-[24px] w-[21px] md:h-[30px] md:w-[27px]"
              alt="Send your message to Aitherapy"
            />
          </button>
        </div>
      </form>
    );
  },
);

Input.displayName = 'Input';

export default Input;
