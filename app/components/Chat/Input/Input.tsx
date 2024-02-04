import Image from "next/image";

import sendIcon from "@/public/home/send-chat.svg";

type InputProps = React.HTMLProps<HTMLTextAreaElement>;

const Input = (props: InputProps) => {
  const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    event.currentTarget.style.height = "1px";
    event.currentTarget.style.height =
      16 + event.currentTarget.scrollHeight + "px";
  };

  return (
    <div className="absolute bottom-16 w-[64vw] left-1/2 -translate-x-1/2">
      <div className='w-full h-full relative'>
        <textarea
          onChange={handleInput}
          placeholder="Message aitherapy..."
          className="textarea w-full pr-16 border-chat-border h-16 text-[1rem] resize-none !outline-0 focus:!outline-0 focus:outline-none focus:border-primary relative"
          {...props}
        ></textarea>
        <Image
          className="absolute bottom-4 right-6"
          src={sendIcon}
          alt="Send your message to aitherapy"
          role='button'
        />
      </div>
    </div>
  );
};

export default Input;
