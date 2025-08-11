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

import type { Tokens } from 'next-firebase-auth-edge';
import { getValidIdToken } from 'next-firebase-auth-edge/lib/next/client';

import type { UserRecord } from 'firebase-admin/auth';

export type AuthContextValue = {
  isLoading: boolean;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  isAuthenticated: boolean;
  fetchAccessToken: (args: {
    forceRefreshToken: boolean;
  }) => Promise<string | null>;
  uid?: string;
  user: UserRecord | null;
};

export type AuthProviderProps = {
  user: UserRecord | null;
  tokens: Tokens | null;
  children: ReactNode;
};

export const AuthContext = createContext<AuthContextValue>({
  isLoading: true,
  setIsLoading: () => {},
  isAuthenticated: false,
  fetchAccessToken: async () => null,
  user: null,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: FunctionComponent<AuthProviderProps> = ({
  tokens,
  user,
  children,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const fetchAccessToken = useCallback(
    async ({ forceRefreshToken }: { forceRefreshToken: boolean }) => {
      if (!tokens) return null;

      const { token: serverIdToken } = tokens;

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
    [tokens],
  );

  return (
    <AuthContext.Provider
      value={{
        fetchAccessToken,
        isLoading,
        setIsLoading,
        isAuthenticated: !!tokens?.token,
        uid: tokens?.decodedToken.uid || user?.uid,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
