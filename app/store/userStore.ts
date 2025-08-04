import { persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';

export type UserState = {
  todaysMessages: number;
  aitPlaygroundMessages: string[];
  userPlaygroundMessages: string[];
  playgroundThreadId: string;
};

export type UserActions = {
  receiveAitMessage: () => void;
  setPlaygroundThreadId: (threadId: string) => void;
  receiveAitPlaygroundMessage: (message: string) => void;
  receiveUserPlaygroundMessage: (message: string) => void;
  clearPlaygroundMessages: () => void;
  setTodaysMessages: (messageCount: number) => void;
};

export type UserStore = UserState & UserActions;

export const initUserStore = (messageCount?: number): UserState => {
  return {
    todaysMessages: messageCount || 0,
    aitPlaygroundMessages: [],
    userPlaygroundMessages: [],
    playgroundThreadId: '',
  };
};

export const defaultInitState: UserState = {
  todaysMessages: 0,
  aitPlaygroundMessages: [],
  userPlaygroundMessages: [],
  playgroundThreadId: '',
};

export const createUserStore = (initState: UserState = defaultInitState) => {
  return createStore<UserStore>()(
    persist(
      set => ({
        ...initState,
        receiveAitMessage: () =>
          set(state => ({ todaysMessages: state.todaysMessages + 1 })),
        receiveAitPlaygroundMessage: (message: string) =>
          set(state => ({
            aitPlaygroundMessages: [...state.aitPlaygroundMessages, message],
          })),
        receiveUserPlaygroundMessage: (message: string) =>
          set(state => ({
            userPlaygroundMessages: [...state.userPlaygroundMessages, message],
          })),
        setTodaysMessages: (messageCount: number) =>
          set(() => ({
            todaysMessages: messageCount,
          })),
        clearPlaygroundMessages: () =>
          set(() => ({
            aitPlaygroundMessages: [],
            userPlaygroundMessages: [],
          })),
        setPlaygroundThreadId: (threadId: string) =>
          set(() => ({
            playgroundThreadId: threadId,
          })),
      }),
      { name: 'user-storage' },
    ),
  );
};
