import { useRef } from "react";

import Image from "next/image";

import sendMessageToGPT from "@/app/actions/gptActions/sendMessageToGPT";

import useChatStore from "@/app/store";

import sendIcon from "@/public/home/send-chat.svg";

type InputProps = React.HTMLProps<HTMLTextAreaElement>;

const Input = (props: InputProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const messageAreaRef = useRef<HTMLTextAreaElement>(null);

  const addGptMessage = useChatStore((state) => state.addGptMessage);
  const addUserMessage = useChatStore((state) => state.addUserMessage);

  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    event.currentTarget.style.height = "1px";
    event.currentTarget.style.height =
      16 + event.currentTarget.scrollHeight + "px";
  };

  const handleKeydown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();

      formRef.current?.requestSubmit();
    }
  };

  const handleMessageSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!messageAreaRef.current || !messageAreaRef.current.value) {
      return;
    }

    addUserMessage(messageAreaRef.current.value);
    const gptResponse = await sendMessageToGPT(messageAreaRef.current.value);
    
    messageAreaRef.current.value = "";
    addGptMessage(gptResponse);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleMessageSubmit}
      className="absolute bottom-16 w-[64vw] left-1/2 -translate-x-1/2"
    >
      <div className="w-full h-full relative">
        <textarea
          ref={messageAreaRef}
          name="message"
          onChange={handleInput}
          onKeyDown={handleKeydown}
          placeholder="Message aitherapy..."
          className="textarea w-full pr-20 border-chat-border h-16 text-[1rem] resize-none !outline-0 focus:!outline-0 focus:outline-none focus:border-primary relative"
          {...props}
        ></textarea>
        <button
          className="btn btn-ghost btn-circle absolute bottom-2 right-6 hover:bg-slate-100 pl-1"
          type="submit"
        >
          <Image src={sendIcon} alt="Send your message to aitherapy" />
        </button>
      </div>
    </form>
  );
};

export default Input;
