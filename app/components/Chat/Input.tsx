'use client';

import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import Image from 'next/image';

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
  ref?: RefObject<HTMLTextAreaElement | null>;
  showAnimatedPlaceholder: boolean;
};

const placeholders = [
  'I need help finding my inner calm.',
  'I can’t stop overthinking everything.',
  'I’m stuck on the same negative thought.',
  'I’m struggling with motivation lately.',
  'I want to understand myself better.',
  'I’m anxious, but I don’t know the reason.',
  'I’m here, but I’m not sure where to begin.',
  'I feel disconnected from everything today.',
  'I keep imagining the worst-case scenario.',
  'Everything feels heavy lately.',
  'Work/school has been overwhelming me.',
];

const LINE_HEIGHT = 24;
const INITIAL_HEIGHT = 50;

export default function Input({
  onChange,
  onSubmit,
  isDisabled,
  showAnimatedPlaceholder,
  ref,
}: InputProps) {
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [placeholder, setPlaceholder] = useState('');
  const [input, setInput] = useState('');

  const formRef = useRef<HTMLFormElement>(null);
  const timeoutIdRef = useRef<NodeJS.Timeout>(null);
  const prevScrollHeightRef = useRef<number>(0);

  useLayoutEffect(() => {
    if (!ref || !ref.current) return;

    ref.current.style.height = ref.current.scrollHeight + 'px';
    prevScrollHeightRef.current = ref.current.scrollHeight;
    ref.current.style.overflowY = 'hidden';
  }, [ref]);

  useEffect(() => {
    setIsButtonDisabled(isDisabled || input.trim().length === 0);
  }, [input, isDisabled]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
     
    if (!showAnimatedPlaceholder) {
      setPlaceholder('Talk about anything');

      if (!timeoutIdRef.current) return;

      clearTimeout(timeoutIdRef.current);

      return;
    }

    if (isDisabled || input.length) {
      setPlaceholder('');

      if (!timeoutIdRef.current) return;

      clearTimeout(timeoutIdRef.current);

      return;
    }

    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const delay = 2000;

    const type = () => {
      const current = placeholders[messageIndex];

      if (!isDeleting) charIndex++;
      else charIndex--;

      setPlaceholder(current.slice(0, charIndex));

      if (!timeoutIdRef.current) return;

      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;

        clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = setTimeout(type, delay);
        return;
      }

      if (isDeleting && charIndex === 0) {
        isDeleting = false;
        messageIndex = (messageIndex + 1) % placeholders.length;

        clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = setTimeout(type, delay);
        return;
      }

      const charWriteDelay = isDeleting ? 20 : 40;
      clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = setTimeout(type, charWriteDelay);
    };

    timeoutIdRef.current = setTimeout(type, delay);

    return () => {
      if (!timeoutIdRef.current) return;

      clearTimeout(timeoutIdRef.current);
    };
  }, [isDisabled, input, showAnimatedPlaceholder]);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!ref || !ref.current || !prevScrollHeightRef.current) return;

    setInput(event.currentTarget.value);
    onChange?.(event);

    // increase and decrease textarea's size based on the current and previous scroll height
    if (ref.current.scrollHeight >= prevScrollHeightRef.current + LINE_HEIGHT) {
      ref.current.style.height = 'auto';
      ref.current.style.height = ref.current.scrollHeight + 'px';
      ref.current.style.overflowY = 'auto';
      prevScrollHeightRef.current = ref.current.scrollHeight;
    } else if (prevScrollHeightRef.current > ref.current.scrollHeight) {
      ref.current.style.height = 'auto';
      ref.current.style.height = ref.current.scrollHeight - LINE_HEIGHT + 'px';
      prevScrollHeightRef.current = ref.current.scrollHeight;

      if (ref.current.scrollHeight - LINE_HEIGHT <= INITIAL_HEIGHT) {
        ref.current.style.overflowY = 'hidden';
      }
    }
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
          placeholder={placeholder}
          // font size should be minimum 16px to prevent zooming in iOS
          className="textarea focus:border-primary relative h-[50px] max-h-[16vh] min-h-auto w-full resize-none rounded-lg bg-white py-3 pr-16 text-base outline-0! placeholder:text-[13px] placeholder:leading-6 focus:outline-hidden focus:outline-0! disabled:border-gray-300 disabled:bg-white disabled:outline-hidden disabled:outline-0! md:h-16 md:min-h-20 md:pr-20 md:text-base md:placeholder:text-base"
        ></textarea>
        <button
          className={`btn btn-circle btn-ghost btn-sm md:btn-md absolute right-2 bottom-2 border-none p-1 pl-2 hover:bg-slate-100 md:right-6 md:bottom-4 ${isButtonDisabled ? 'btn-disabled' : ''}`}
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
}
