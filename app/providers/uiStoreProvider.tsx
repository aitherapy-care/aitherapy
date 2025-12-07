'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';

import { useStore } from 'zustand';

import { createUIStore, initUIStore, type UIStore } from '@store/uiStore';

export type UIStoreApi = ReturnType<typeof createUIStore>;

export const UIStoreContext = createContext<UIStoreApi | undefined>(undefined);

type UIStoreProviderProps = {
  children: ReactNode;
};

export const UIStoreProvider = ({ children }: UIStoreProviderProps) => {
  const storeRef = useRef<UIStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createUIStore(initUIStore());
  }

  return (
    <UIStoreContext.Provider value={storeRef.current}>
      {children}
    </UIStoreContext.Provider>
  );
};

export const useUIStore = <T,>(selector: (store: UIStore) => T): T => {
  const uiStoreContext = useContext(UIStoreContext);

  if (!uiStoreContext) {
    throw new Error(`useUIStore must be used within UIStoreProvider`);
  }

  return useStore(uiStoreContext, selector);
};
