import { useRef } from 'react';

import Image from 'next/image';

import useChatStore from '@store';

import { sendMessageToGPT } from '@actions/gptActions';

import sendIcon from '@/public/home/send-chat.svg';

type InputProps = React.ComponentPropsWithoutRef<'textarea'>;

const Input = (props: InputProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const messageAreaRef = useRef<HTMLTextAreaElement>(null);

  const addUserMessageToStore = useChatStore(state => state.addUserMessage);
  const addPendingGptMessageToStore = useChatStore(
    state => state.addPendingGptMessage,
  );
  const setGptMessageText = useChatStore(state => state.setGptMessageText);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    event.currentTarget.style.height = '1px';
    event.currentTarget.style.height =
      18 + event.currentTarget.scrollHeight + 'px';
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

    const submitValue = messageAreaRef.current?.value;

    if (!submitValue) {
      return;
    }

    addUserMessageToStore(submitValue);
    messageAreaRef.current.value = '';
    // Fix textarea size remaining the same after submit
    messageAreaRef.current.style.height = '64px';
    addPendingGptMessageToStore();

    const gptResponse = await sendMessageToGPT(submitValue);
    setGptMessageText(gptResponse);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleMessageSubmit}
      className="w-[80vw] sm:w-[64vw]"
    >
      <div className="relative h-full w-full">
        <textarea
          ref={messageAreaRef}
          name="message"
          onChange={handleInput}
          onKeyDown={handleKeydown}
          placeholder="Message aitherapy..."
          className="border-chat-border textarea relative h-16 max-h-28 w-full resize-none pr-16 text-sm !outline-0 focus:border-primary focus:outline-none focus:!outline-0 md:max-h-32 lg:max-h-48 lg:pr-20 lg:text-base"
          {...props}
        ></textarea>
        <button
          className="btn btn-circle btn-ghost absolute bottom-2 right-2 pl-1 hover:bg-slate-100 lg:right-6"
          type="submit"
        >
          <Image
            src={sendIcon}
            className="h-[21px] w-[18px] md:h-[27px] md:w-6"
            alt="Send your message to aitherapy"
          />
        </button>
      </div>
    </form>
  );
};

export default Input;
