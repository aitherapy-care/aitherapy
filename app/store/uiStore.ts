import { createStore } from 'zustand/vanilla';

export type UIState = {
  isSubscribeOverlayVisible: boolean;
};

export type UIActions = {
  setIsSubscribeOverlayVisible: (isVisible: boolean) => void;
};

export type UIStore = UIState & UIActions;

export const initUIStore = (): UIState => {
  return {
    isSubscribeOverlayVisible: false,
  };
};

export const defaultInitState: UIState = {
  isSubscribeOverlayVisible: false,
};

export const createUIStore = (initState: UIState = defaultInitState) => {
  return createStore<UIStore>()(set => ({
    ...initState,
    setIsSubscribeOverlayVisible: (isVisible: boolean) =>
      set(() => ({
        isSubscribeOverlayVisible: isVisible,
      })),
  }));
};
