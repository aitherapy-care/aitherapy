import { create } from 'zustand';

type ChatState = {
  messages: Message[];
};

type ChatActions = {
  addUserMessage: (message: string) => void;
  addAitMessage: (message: string) => void;
  setGptMessageText: (text: string) => void;
};

const useChatStore = create<ChatState & ChatActions>(set => ({
  messages: [],
  addUserMessage: message =>
    set(state => ({
      messages: [...state.messages, { text: message, sender: 'User' }],
    })),
  addAitMessage: message =>
    set(state => ({
      messages: [...state.messages, { text: message, sender: 'aitherapy' }],
    })),
  setGptMessageText: (text: string) =>
    set(state => ({
      messages: [
        ...state.messages.slice(0, -1),
        { isPending: false, text, sender: 'aitherapy' },
      ],
    })),
}));

export default useChatStore;
