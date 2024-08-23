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
};

const Input = forwardRef<HTMLTextAreaElement, InputProps>(
  ({ onChange, onSubmit, input }, ref) => {
    const [isButtonDisabled, setIsButtonDisabled] = useState(true);

    const formRef = useRef<HTMLFormElement>(null);

    const screenSize = useScreenSize();

    const isLargeScreen = screenSize.width >= 768;

    useEffect(() => {
      setIsButtonDisabled(input.trim().length === 0);
    }, [input]);

    const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(event);
      event.currentTarget.style.height = '1px';
      event.currentTarget.style.height =
        (isLargeScreen ? 18 : 4) + event.currentTarget.scrollHeight + 'px';
    };

    const handleKeydown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === 'Enter' && !event.shiftKey && !isButtonDisabled) {
        event.preventDefault();

        formRef.current?.requestSubmit();
      }
    };

    return (
      <form ref={formRef} onSubmit={onSubmit} className="w-full">
        <div className="relative h-full w-full ">
          <textarea
            ref={ref}
            name="message"
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeydown}
            placeholder="Message aitherapy..."
            className="border-chat-border textarea relative h-[50px] md:h-16 max-h-[16vh] w-full resize-none pr-16 text-base !outline-0 focus:border-primary focus:outline-none focus:!outline-0 md:pr-20 md:text-base"
          ></textarea>
          <button
            className={`md:right-6 btn btn-circle btn-ghost btn-sm absolute bottom-4 md:bottom-2 right-2 p-1 pl-2 md:btn-md hover:bg-slate-100 ${isButtonDisabled ? 'btn-disabled' : ''}`}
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
