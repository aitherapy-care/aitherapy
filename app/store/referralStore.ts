import { persist } from 'zustand/middleware';
import { createStore } from 'zustand/vanilla';

export type ReferralState = {
  expirationSeen: boolean;
  firstTimeRewardSeen: boolean;
  inviterReferralCode: string;
};

export type ReferralActions = {
  setExpirationSeen: (expirationSeen: boolean) => void;
  setFirstTimeRewardSeen: (firstTimeRewardSeen: boolean) => void;
  setInviterReferralCode: (code: string) => void;
};

export type ReferralStore = ReferralState & ReferralActions;

export const initReferralStore = (): ReferralState => {
  return {
    expirationSeen: false,
    firstTimeRewardSeen: false,
    inviterReferralCode: '',
  };
};

export const defaultInitState: ReferralState = {
  expirationSeen: false,
  firstTimeRewardSeen: false,
  inviterReferralCode: '',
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
        setInviterReferralCode: (code: string) =>
          set(() => ({ inviterReferralCode: code })),
      }),
      { name: 'referral-storage' },
    ),
  );
};
