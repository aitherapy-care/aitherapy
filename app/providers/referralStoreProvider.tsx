'use client';

import { createContext, type ReactNode, useContext, useRef } from 'react';

import { useStore } from 'zustand';

import {
  createReferralStore,
  initReferralStore,
  type ReferralStore,
} from '@store/referralStore';

export type ReferralStoreApi = ReturnType<typeof createReferralStore>;

export const ReferralStoreContext = createContext<ReferralStoreApi | undefined>(
  undefined,
);

type ReferralStoreProviderProps = {
  children: ReactNode;
  messageCount?: number;
};

export const ReferralStoreProvider = ({
  children,
}: ReferralStoreProviderProps) => {
  const storeRef = useRef<ReferralStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createReferralStore(initReferralStore());
  }

  return (
    <ReferralStoreContext.Provider value={storeRef.current}>
      {children}
    </ReferralStoreContext.Provider>
  );
};

export const useReferralStore = <T,>(
  selector: (store: ReferralStore) => T,
): T => {
  const counterStoreContext = useContext(ReferralStoreContext);

  if (!counterStoreContext) {
    throw new Error(
      `useReferralStore must be used within ReferralStoreProvider`,
    );
  }

  return useStore(counterStoreContext, selector);
};
