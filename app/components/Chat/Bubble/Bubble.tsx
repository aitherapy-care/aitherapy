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

  const bubbleClassname = `chat-bubble ${
    sender === 'user'
      ? 'chat-bubble-white text-black'
      : 'chat-bubble-primary text-white'
  } ${bubbleClasses} text-sm lg:text-base max-w-[60vw] lg:max-w-[40vw]`;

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
