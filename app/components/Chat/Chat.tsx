import { type ComponentPropsWithoutRef, forwardRef, useEffect } from 'react';

import { type UIMessage, useSmoothText } from '@convex-dev/agent/react';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

type ChatMessageProps = {
  message: UIMessage;
  onStream?: () => void;
} & ComponentPropsWithoutRef<'section'>;

function getInTwoDigits(num?: string) {
  if (!num) return;

  return ('0' + num).slice(-2);
}

const ChatMessage = forwardRef<HTMLDivElement, ChatMessageProps>(function (
  { message, onStream, ...props },
  ref,
) {
  const [visibleText, streamState] = useSmoothText(message.text, {
    startStreaming: message.status === 'streaming',
  });

  useEffect(() => {
    if (!onStream) return;

    onStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streamState.cursor]);

  const messageText = onStream ? visibleText.toString() : message.text;
  const sanitizedText = DOMPurify.sanitize(
    marked.parse(messageText, { async: false }),
  );

  const showLoadingAnimation =
    message.status === 'pending' && message.role === 'assistant';

  return (
    <div
      ref={ref}
      {...props}
      className={`${message.role === 'user' ? 'ml-auto bg-white' : 'bg-primary-light mr-auto'} mb-4 flex w-fit flex-col gap-2 rounded-xl px-4 py-3 md:max-w-[70%] ${props.className || ''}`}
    >
      <p
        dangerouslySetInnerHTML={{
          __html: showLoadingAnimation
            ? `<span className="loading loading-ring text-primary"></span>`
            : sanitizedText,
        }}
        className="text-sm break-words whitespace-pre-wrap [&>p>strong]:font-semibold [&>p>em]:font-medium md:text-base"
      ></p>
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
