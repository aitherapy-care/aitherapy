import { type ComponentPropsWithoutRef, forwardRef } from 'react';

import { type UIMessage } from '@convex-dev/agent/react';
import DOMPurify from 'dompurify';
import { AnimatePresence, motion } from 'framer-motion';
import { marked } from 'marked';

import { splitHtmlBySentence } from '@utils';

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
  const messageText = message.text;

  console.log('messageText :>> ', messageText);

  const sanitizedHtml = DOMPurify.sanitize(
    marked.parse(messageText, { async: false }),
  );

  // Our per-sentence chunks
  const sentenceChunks = splitHtmlBySentence(sanitizedHtml);

  console.log('sentenceChunks :>> ', sentenceChunks);

  const isStreaming =
    message.status === 'pending' && message.role === 'assistant';

  return (
    <div
      ref={ref}
      {...props}
      className={`${
        message.role === 'user'
          ? 'ml-auto bg-white'
          : 'bg-primary-light mr-auto'
      } mb-4 flex w-fit flex-col gap-2 rounded-xl px-4 py-3 md:max-w-[70%] ${
        props.className || ''
      }`}
    >
      {/* ----- ASSISTANT: animated per-sentence fade-ins ----- */}
      {message.role === 'assistant' && !isStreaming && (
        <div className="text-sm break-words whitespace-pre-wrap md:text-base [&_strong]:font-semibold">
          <AnimatePresence initial={false}>
            {sentenceChunks.map((html, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* ----- ASSISTANT STREAMING: still fade per sentence ----- */}
      {message.role === 'assistant' && isStreaming && (
        <div className="text-sm break-words whitespace-pre-wrap md:text-base [&_strong]:font-semibold">
          <AnimatePresence initial={false}>
            {sentenceChunks.map((html, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            ))}

            {/* blinking loader for still-streaming text */}
            <motion.span
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-block"
            >
              <span className="loading loading-dots text-primary"></span>
            </motion.span>
          </AnimatePresence>
        </div>
      )}

      {/* ----- USER MESSAGE (no animation) ----- */}
      {message.role === 'user' && (
        <p
          className="text-sm break-words whitespace-pre-wrap md:text-base [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
      )}

      {/* timestamp */}
      {message._creationTime && messageText.length ? (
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
