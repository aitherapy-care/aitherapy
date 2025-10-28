import { persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';

export type ReferralState = {
  expirationSeen: boolean;
  firstTimeRewardSeen: boolean;
};

export type ReferralActions = {
  setExpirationSeen: (expirationSeen: boolean) => void;
  setFirstTimeRewardSeen: (firstTimeRewardSeen: boolean) => void;
};

export type ReferralStore = ReferralState & ReferralActions;

export const initReferralStore = (): ReferralState => {
  return {
    expirationSeen: false,
    firstTimeRewardSeen: false,
  };
};

export const defaultInitState: ReferralState = {
  expirationSeen: false,
  firstTimeRewardSeen: false,
};

export const createReferralStore = (
  initState: ReferralState = defaultInitState,
) => {
  return createStore<ReferralStore>()(
    persist(
      set => ({
        ...initState,
        setExpirationSeen: (expirationSeen: boolean) =>
          set(() => ({ expirationSeen })),
        setFirstTimeRewardSeen: (firstTimeRewardSeen: boolean) =>
          set(() => ({ firstTimeRewardSeen })),
      }),
      { name: 'referral-storage' },
    ),
  );
};
