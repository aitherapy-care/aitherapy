import { useRef } from 'react';

import Image from 'next/image';

import useChatStore from '@store';

import { sendMessageToGPT } from '@actions/gptActions';

import sendIcon from '@/public/home/send-chat.svg';

type InputProps = React.ComponentPropsWithoutRef<'textarea'>;

const Input = (props: InputProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const messageAreaRef = useRef<HTMLTextAreaElement>(null);

  const addGptMessage = useChatStore(state => state.addGptMessage);
  const addUserMessage = useChatStore(state => state.addUserMessage);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    event.currentTarget.style.height = '1px';
    event.currentTarget.style.height =
      16 + event.currentTarget.scrollHeight + 'px';
  };

  const handleKeydown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();

      formRef.current?.requestSubmit();
    }
  };

  const handleMessageSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!messageAreaRef.current || !messageAreaRef.current.value) {
      return;
    }

    addUserMessage(messageAreaRef.current.value);
    const gptResponse = await sendMessageToGPT(messageAreaRef.current.value);

    messageAreaRef.current.value = '';
    addGptMessage(gptResponse);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleMessageSubmit}
      className="absolute bottom-16 left-1/2 w-[64vw] -translate-x-1/2"
    >
      <div className="relative h-full w-full">
        <textarea
          ref={messageAreaRef}
          name="message"
          onChange={handleInput}
          onKeyDown={handleKeydown}
          placeholder="Message aitherapy..."
          className="textarea relative h-16 w-full resize-none border-chat-border pr-20 text-[1rem] !outline-0 focus:border-primary focus:outline-none focus:!outline-0"
          {...props}
        ></textarea>
        <button
          className="btn btn-circle btn-ghost absolute bottom-2 right-6 pl-1 hover:bg-slate-100"
          type="submit"
        >
          <Image src={sendIcon} alt="Send your message to aitherapy" />
        </button>
      </div>
    </form>
  );
};

export default Input;
