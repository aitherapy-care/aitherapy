import { persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';

export type UserState = {
  todaysMessages: number;
  hasHitTodaysLimit: boolean;
  aitPlaygroundMessages: string[];
  userPlaygroundMessages: string[];
  playgroundThreadId: string;
  mainChatThreadId: string;
  isAccountDeletedRecently: boolean;
};

export type UserActions = {
  receiveAitMessage: () => void;
  setHasHitTodaysLimit: (hitLimit: boolean) => void;
  setPlaygroundThreadId: (threadId: string) => void;
  setMainChatThreadId: (threadId: string) => void;
  receiveAitPlaygroundMessage: (message: string) => void;
  receiveUserPlaygroundMessage: (message: string) => void;
  clearPlaygroundMessages: () => void;
  setTodaysMessages: (messageCount: number) => void;
  setAccountDeletedRecently: (isDeletedRecently: boolean) => void;
};

export type UserStore = UserState & UserActions;

export const initUserStore = (messageCount?: number): UserState => {
  return {
    hasHitTodaysLimit: false,
    todaysMessages: messageCount || 0,
    aitPlaygroundMessages: [],
    userPlaygroundMessages: [],
    mainChatThreadId: '',
    playgroundThreadId: '',
    isAccountDeletedRecently: false,
  };
};

export const defaultInitState: UserState = {
  hasHitTodaysLimit: false,
  todaysMessages: 0,
  aitPlaygroundMessages: [],
  userPlaygroundMessages: [],
  playgroundThreadId: '',
  mainChatThreadId: '',
  isAccountDeletedRecently: false,
};

export const createUserStore = (initState: UserState = defaultInitState) => {
  return createStore<UserStore>()(
    persist(
      set => ({
        ...initState,
        receiveAitMessage: () =>
          set(state => ({ todaysMessages: state.todaysMessages + 1 })),
        receiveAitPlaygroundMessage: (messageId: string) =>
          set(state => ({
            aitPlaygroundMessages: [
              ...new Set([...state.aitPlaygroundMessages, messageId]),
            ],
          })),
        receiveUserPlaygroundMessage: (messageId: string) =>
          set(state => ({
            userPlaygroundMessages: [
              ...new Set([...state.userPlaygroundMessages, messageId]),
            ],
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
        setMainChatThreadId: (threadId: string) =>
          set(() => ({
            mainChatThreadId: threadId,
          })),
        setAccountDeletedRecently: (isDeletedRecently: boolean) =>
          set(() => ({
            isAccountDeletedRecently: isDeletedRecently,
          })),
        setHasHitTodaysLimit: (hitLimit: boolean) =>
          set(() => ({
            hasHitTodaysLimit: hitLimit,
          })),
      }),
      { name: 'user-storage' },
    ),
  );
};
