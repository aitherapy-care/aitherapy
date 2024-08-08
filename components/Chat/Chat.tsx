import { PropsWithChildren } from 'react';

type ChatProps = PropsWithChildren & {
  sender: 'User' | 'aitherapy';
};

export default function Chat({ sender, children }: ChatProps) {
  return (
    <section
      className={`${sender === 'User' ? 'self-end bg-white' : 'self-start bg-primary-light'} w-fit max-w-[90%] rounded-lg px-4 py-3`}
    >
      <p className="break-words text-base">{children}</p>
    </section>
  );
}
