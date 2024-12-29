type ChatMessageProps = {
  content: string;
  role: 'function' | 'system' | 'user' | 'assistant' | 'data' | 'tool';
};

export default function ChatMessage({ content, role }: ChatMessageProps) {
  return (
    <section
      className={`${role === 'user' ? 'self-end bg-white' : 'self-start bg-primary-light'} w-fit max-w-[85%] rounded-lg px-4 py-3 md:max-w-[70%]`}
    >
      <p className="break-words text-sm md:text-base">{content}</p>
    </section>
  );
}
