import { Message } from '@aitherapy/types';

type BubbleProps = React.ComponentPropsWithoutRef<'div'> & {
  message: Message;
  bubbleClasses?: string;
};

const Bubble = ({
  message: { sender, text },
  bubbleClasses,
  className,
  ...otherProps
}: BubbleProps) => {
  const chatClassname = `chat ${
    sender === 'user' ? 'chat-end' : 'chat-start'
  } ${className}`;

  const bubbleClassname = `chat-bubble ${
    sender === 'user'
      ? 'chat-bubble-primary text-white'
      : 'chat-bubble-primary text-white'
  } ${bubbleClasses}`;

  return (
    <div className={chatClassname} {...otherProps}>
      <div className={bubbleClassname}>{text}</div>
    </div>
  );
};

export default Bubble;
