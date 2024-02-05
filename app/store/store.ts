import { create } from 'zustand';

type Message = {
  text: string;
  sender: 'user' | 'gpt';
};

type ChatState = {
  messages: Message[];
};

type ChatActions = {
  addUserMessage: (message: string) => void;
  addGptMessage: (message: string) => void;
};

const useChatStore = create<ChatState & ChatActions>(set => ({
  messages: [],
  addUserMessage: message =>
    set(state => ({
      messages: [...state.messages, { text: message, sender: 'user' }],
    })),
  addGptMessage: message =>
    set(state => ({
      messages: [...state.messages, { text: message, sender: 'gpt' }],
    })),
}));

export default useChatStore;
