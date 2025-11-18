import { type ComponentPropsWithoutRef, forwardRef } from 'react';

import { type UIMessage, useSmoothText } from '@convex-dev/agent/react';

type ChatMessageProps = {
  message: UIMessage;
} & ComponentPropsWithoutRef<'section'>;

function getInTwoDigits(num?: string) {
  if (!num) return;

  return ('0' + num).slice(-2);
}

const ChatMessage = forwardRef<HTMLDivElement, ChatMessageProps>(function (
  { message, ...props },
  ref,
) {
  const [visibleText] = useSmoothText(message.text, {
    startStreaming: message.status === 'streaming',
  });

  return (
    <div
      ref={ref}
      {...props}
      className={`${message.role === 'user' ? 'ml-auto bg-white' : 'bg-primary-light mr-auto'} mb-4 flex w-fit flex-col gap-2 rounded-xl px-4 py-3 md:max-w-[70%] ${props.className || ''}`}
    >
      <p className="text-sm break-words whitespace-pre-wrap md:text-base">
        {message.status === 'pending' && message.role === 'assistant' ? (
          <span className="loading loading-ring text-primary"></span>
        ) : (
          visibleText.toString()
        )}
      </p>
      {message._creationTime && visibleText.toString().length ? (
        <span className="self-end text-xs text-gray-600 md:text-sm">
          {getInTwoDigits(
            new Date(message._creationTime).getHours().toString(),
          )}
          :
          {getInTwoDigits(
            new Date(message._creationTime).getMinutes().toString(),
          )}
        </span>
      ) : null}
    </div>
  );
});

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage;
