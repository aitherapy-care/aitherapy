'use client';

import {
  createContext,
  type Dispatch,
  type FunctionComponent,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useState,
} from 'react';

import type { Claims } from 'next-firebase-auth-edge/lib/auth/claims';
import { getValidIdToken } from 'next-firebase-auth-edge/lib/next/client';

import type { UserInfo } from 'firebase/auth';

export type User = {
  emailVerified: boolean;
  customClaims: Claims;
} & UserInfo;

export type AuthContextValue = {
  isLoading: boolean;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  isAuthenticated: boolean;
  uid?: string;
  fetchAccessToken: (args: {
    forceRefreshToken: boolean;
  }) => Promise<string | null>;
};

export type AuthProviderProps = {
  serverIdToken?: string;
  uid?: string;
  children: ReactNode;
};

export const AuthContext = createContext<AuthContextValue>({
  isLoading: true,
  setIsLoading: () => {},
  isAuthenticated: false,
  fetchAccessToken: async () => null,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: FunctionComponent<AuthProviderProps> = ({
  serverIdToken,
  uid,
  children,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccessToken = useCallback(
    async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
      if (!serverIdToken) return null;

      if (forceRefreshToken) {
        const idToken = await getValidIdToken({
          serverIdToken,
          refreshTokenUrl: '/api/refresh-token',
        });

        return idToken;
      }

      return serverIdToken;
    },
    [serverIdToken],
  );

  return (
    <AuthContext.Provider
      value={{
        fetchAccessToken,
        isLoading,
        setIsLoading,
        isAuthenticated: !!serverIdToken || false,
        uid,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
