export type Message = {
  text?: string;
  sender: 'user' | 'gpt';
  isPending?: boolean;
};
