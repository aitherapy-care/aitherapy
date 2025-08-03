import { type ComponentPropsWithoutRef, forwardRef } from 'react';

import { type UIMessage, useSmoothText } from '@convex-dev/agent/react';

type ChatMessageProps = {
  message: UIMessage;
} & ComponentPropsWithoutRef<'section'>;

function getInTwoDigits(num?: string) {
  if (!num) return;

  return ('0' + num).slice(-2);
}

const ChatMessage = forwardRef<HTMLElement, ChatMessageProps>(function (
  { message, ...props },
  ref,
) {
  const [visibleText] = useSmoothText(message.content, {
    startStreaming: message.status === 'streaming',
  });

  return (
    <section
      ref={ref}
      {...props}
      className={`${message.role === 'user' ? 'self-end bg-white' : 'self-start bg-primary-light'} flex w-fit flex-col gap-2 rounded-lg px-4 py-3 md:max-w-[70%] ${props.className || ''}`}
    >
      <p className="break-words text-sm md:text-base">{visibleText}</p>
      {message.createdAt ? (
        <span className="self-end text-xs text-gray-600 md:text-sm">
          {getInTwoDigits(message.createdAt.getHours().toString())}:
          {getInTwoDigits(message.createdAt.getMinutes().toString())}
        </span>
      ) : null}
    </section>
  );
});

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage;
