import { Message } from '@aitherapy/types';

type BubbleProps = React.ComponentPropsWithoutRef<'div'> & {
  message: Message;
  bubbleClasses?: string;
};

const Bubble = ({
  message: { sender, text, isPending },
  bubbleClasses,
  className,
  ...otherProps
}: BubbleProps) => {
  const chatClassname = `chat ${
    sender === 'user' ? 'chat-end' : 'chat-start'
  } ${className}`;

  const bubbleClassname = `chat-bubble before:content-none !rounded-2xl ${
    sender === 'user'
      ? 'text-black bg-white border-[1px] border-chat-border'
      : 'chat-bubble-primary text-white'
  } ${bubbleClasses} text-sm lg:text-base max-w-[60vw] lg:max-w-[40vw] break-words`;

  if (isPending) {
    return (
      <div className={chatClassname} {...otherProps}>
        <div className={bubbleClassname}>
          <span className="loading loading-dots loading-md"></span>
        </div>
      </div>
    );
  }

  return (
    <div className={chatClassname} {...otherProps}>
      <div className={bubbleClassname}>{text}</div>
    </div>
  );
};

export default Bubble;
