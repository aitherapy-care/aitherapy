import { type UIMessage, useSmoothText } from '@convex-dev/agent/react';

type ChatMessageProps = {
  message: UIMessage;
};

function getInTwoDigits(num?: string) {
  if (!num) return;

  return ('0' + num).slice(-2);
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [visibleText] = useSmoothText(message.content, {
    startStreaming: message.status === 'streaming',
  });

  return (
    <section
      className={`${message.role === 'user' ? 'self-end bg-white' : 'self-start bg-primary-light'} flex w-fit flex-col gap-2 rounded-lg px-4 py-3 md:max-w-[70%]`}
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
}
