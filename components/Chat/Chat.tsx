type ChatProps = {
  message: Message;
};

export default function ChatMessage({ message }: ChatProps) {
  return (
    <section
      className={`${message.sender === 'User' ? 'self-end bg-white' : 'self-start bg-primary-light'} w-fit max-w-[70%] rounded-lg px-4 py-3`}
    >
      <p className="break-words text-base">{message.text}</p>
    </section>
  );
}
