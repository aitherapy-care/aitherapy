import { type Message } from '@aitherapy/types';
import { create } from 'zustand';

type ChatState = {
  messages: Message[];
};

type ChatActions = {
  addUserMessage: (message: string) => void;
  addPendingGptMessage: () => void;
  setGptMessageText: (text: string) => void;
};

const useChatStore = create<ChatState & ChatActions>(set => ({
  messages: [],
  addUserMessage: message =>
    set(state => ({
      messages: [...state.messages, { text: message, sender: 'user' }],
    })),
  addPendingGptMessage: () =>
    set(state => ({
      messages: [...state.messages, { isPending: true, sender: 'gpt' }],
    })),
  setGptMessageText: (text: string) =>
    set(state => ({
      messages: [
        ...state.messages.slice(0, -1),
        { isPending: false, text, sender: 'gpt' },
      ],
    })),
}));

export default useChatStore;
