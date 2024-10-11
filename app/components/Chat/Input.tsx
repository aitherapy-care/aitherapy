'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';

import Image from 'next/image';

import sendIcon from '@public/home/send-chat.svg';
import sendIconDisabled from '@public/home/send-chat-disabled.svg';

import useScreenSize from '@hooks/useScreenSize';

type InputProps = {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onChange: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | string,
  ) => void;
  input: string;
  isDisabled?: boolean;
};

const Input = forwardRef<HTMLTextAreaElement, InputProps>(
  ({ onChange, onSubmit, input, isDisabled }, ref) => {
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);

    const formRef = useRef<HTMLFormElement>(null);

    const screenSize = useScreenSize();

    const isLargeScreen = screenSize.width >= 768;

    useEffect(() => {
      setIsButtonDisabled(isDisabled || input.trim().length === 0);
    }, [input, isDisabled]);

    const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(event);
      event.currentTarget.style.height = '1px';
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

    return (
      <form ref={formRef} onSubmit={onSubmit} className="w-full">
        <div className="relative h-full w-full ">
          <textarea
            ref={ref}
            disabled={isDisabled}
            name="message"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeydown}
            placeholder="Message aitherapy..."
            className="border-chat-border textarea relative h-[50px] max-h-[16vh] w-full resize-none pr-16 text-base !outline-0 focus:border-primary focus:outline-none focus:!outline-0 md:h-16 md:pr-20 md:text-base"
          ></textarea>
          <button
            className={`btn btn-circle btn-ghost btn-sm absolute bottom-4 right-2 p-1 pl-2 md:btn-md hover:bg-slate-100 md:bottom-3 md:right-6 lg:bottom-4 ${isButtonDisabled ? 'btn-disabled' : ''}`}
            type="submit"
            disabled={isButtonDisabled}
          >
            <Image
              src={isButtonDisabled ? sendIconDisabled : sendIcon}
              className="h-[24px] w-[21px] md:h-[30px] md:w-[27px]"
              alt="Send your message to aitherapy"
            />
          </button>
        </div>
      </form>
    );
  },
);

Input.displayName = 'Input';

export default Input;
