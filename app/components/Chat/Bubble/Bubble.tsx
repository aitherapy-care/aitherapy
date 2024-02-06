import { Message } from '@aitherapy/types';

type BubbleProps = React.ComponentPropsWithoutRef<'div'> & { message: Message };

const Bubble = ({
  message: { sender, text },
  className,
  ...otherProps
}: BubbleProps) => {
  if (sender === 'user') {
    return (
      <div className={`chat chat-end ${className}`} {...otherProps}>
        <div className="chat-bubble chat-bubble-primary text-white">{text}</div>
      </div>
    );
  }

  return (
    <div className={`chat chat-start ${className}`}>
      <div className="chat-bubble chat-bubble-primary text-white">{text}</div>
    </div>
  );
};

export default Bubble;
