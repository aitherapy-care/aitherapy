import { createStore } from 'zustand/vanilla';

export type UserState = {
  todaysMessages: number;
};

export type UserActions = {
  receiveAitMessage: () => void;
};

export type UserStore = UserState & UserActions;

export const initUserStore = (messageCount: number): UserState => {
  return { todaysMessages: messageCount };
};

export const defaultInitState: UserState = {
  todaysMessages: 0,
};

export const createUserStore = (initState: UserState = defaultInitState) => {
  return createStore<UserStore>()(set => ({
    ...initState,
    receiveAitMessage: () =>
      set(state => ({ todaysMessages: state.todaysMessages + 1 })),
  }));
};
