type ChatProps = {
  sender: 'User' | 'aitherapy';
  message: string;
};

export default function Chat({ sender, message }: ChatProps) {
  return (
    <section
      className={`${sender === 'User' ? 'bg-white self-end' : 'bg-primary-light self-start'} rounded-lg px-4 py-3 w-fit max-w-[90%]`}
    >
      <p className="break-words text-base">{message}</p>
    </section>
  );
}
