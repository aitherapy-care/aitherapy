'use client';

import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';

import { type UIMessage, useSmoothText } from '@convex-dev/agent/react';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

type ChatMessageProps = {
  message: UIMessage;
  className?: string;
};

type MessageWrapperProps = {
  message: UIMessage;
  ref: Ref<HTMLDivElement>;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

function getInTwoDigits(num?: string) {
  if (!num) return;
  return ('0' + num).slice(-2);
}

function MessageWrapper({
  message,
  ref,
  children,
  className,
}: MessageWrapperProps) {
  return (
    <div
      ref={ref}
      className={`${message.role === 'user' ? 'ml-auto bg-white' : 'bg-primary-light mr-auto'} prose lg:prose-md prose-pre:p-0 prose-pre:m-0 prose-pre:bg-transparent prose-p:mb-4 prose-p:last:mb-1 prose-p:mt-0 prose-ol:my-0 prose-ol:-mt-1 prose-ol:leading-5 prose-ul:my-0 prose-ul:-mt-1 prose-ul:leading-5 mb-4 flex w-fit flex-col gap-0 rounded-xl p-4 text-sm! md:max-w-[70%] md:text-base! ${className || ''}`}
      style={{ transition: 'width 300ms, height 300ms' }}
    >
      {children}
      {message._creationTime && message.text.length ? (
        <span className="mt-2 ml-4 self-end text-xs text-gray-600 md:text-sm">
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
}

const ChatMessage = forwardRef<HTMLDivElement, ChatMessageProps>(
  ({ message, className }, ref) => {
    const [visibleText] = useSmoothText(message.text, {
      startStreaming:
        message.role === 'assistant' &&
        (message.status === 'pending' || message.status === 'streaming'),
      charsPerSec: 32,
    });
    const isLoading =
      message.role === 'assistant' && message.status === 'pending';

    let messageContent: string | React.JSX.Element;

    if (isLoading) {
      messageContent = (
        <span className="loading loading-ring text-primary"></span>
      );
    } else {
      const sanitizedText = DOMPurify.sanitize(
        marked.parse(visibleText, { async: false }),
      );
      messageContent = (
        <p dangerouslySetInnerHTML={{ __html: sanitizedText }} />
      );
    }

    return (
      <MessageWrapper message={message} ref={ref} className={className}>
        {messageContent}
      </MessageWrapper>
    );
  },
);

ChatMessage.displayName = 'ChatMessage';

export default ChatMessage;
