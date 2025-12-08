import { createStore } from 'zustand/vanilla';

export type UIState = {
  isSubscribeOverlayVisible: boolean;
  isSidebarOpen: boolean;
};

export type UIActions = {
  setIsSubscribeOverlayVisible: (isVisible: boolean) => void;
  setIsSidebarOpen: (isOpen: boolean) => void;
};

export type UIStore = UIState & UIActions;

export const initUIStore = (): UIState => {
  return {
    isSubscribeOverlayVisible: false,
    isSidebarOpen: false,
  };
};

export const defaultInitState: UIState = {
  isSubscribeOverlayVisible: false,
  isSidebarOpen: false,
};

export const createUIStore = (initState: UIState = defaultInitState) => {
  return createStore<UIStore>()(set => ({
    ...initState,
    setIsSubscribeOverlayVisible: (isVisible: boolean) =>
      set(() => ({
        isSubscribeOverlayVisible: isVisible,
      })),
    setIsSidebarOpen: (isOpen: boolean) =>
      set(() => ({
        isSidebarOpen: isOpen,
      })),
  }));
};
