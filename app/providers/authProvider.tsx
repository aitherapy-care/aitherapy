'use client';

import {
  createContext,
  type Dispatch,
  type FunctionComponent,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import type { Tokens } from 'next-firebase-auth-edge';
import { getValidIdToken } from 'next-firebase-auth-edge/lib/next/client';

import { getRedirectResult } from 'firebase/auth';
import type { UserRecord } from 'firebase-admin/auth';

import { auth } from '../lib/firebase/auth';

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
  const redirectHandled = useRef(false);

  useEffect(() => {
    // Prevent double execution in development mode (React StrictMode)
    if (redirectHandled.current) return;

    const handleRedirect = async () => {
      try {
        setIsLoading(true);
        console.log('Checking for redirect result...');

        const result = await getRedirectResult(auth);

        console.log('Redirect result:', result);

        if (result) {
          redirectHandled.current = true;
          console.log('User signed in:', result.user.email);

          // User signed in successfully
          const token = await result.user.getIdToken();

          // Send token to your API route for next-firebase-auth-edge
          const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token }),
          });

          if (response.ok) {
            // Force a page reload to get the updated cookies
            window.location.href = '/';
          } else {
            console.error('Login API call failed');
          }
        }
      } catch (error) {
        console.error('Redirect error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    handleRedirect();
  }, []); // Empty dependency array - only run once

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
