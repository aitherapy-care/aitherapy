type ChatMessageProps = {
  content: string;
  role: 'user' | 'assistant' | 'system';
};

export default function ChatMessage({ content, role }: ChatMessageProps) {
  return (
    <section
      className={`${role === 'user' ? 'self-end bg-white' : 'self-start bg-primary-light'} w-fit max-w-[70%] rounded-lg px-4 py-3`}
    >
      <p className="break-words text-sm md:text-base">{content}</p>
    </section>
  );
}
