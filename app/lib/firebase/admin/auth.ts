import { getAuth, UserRecord } from 'firebase-admin/auth';

import { CustomUserClaims } from '../types';
import { initAdmin } from './firebase';
import { setUserDocumentFromAdmin } from './firestore';

export const getUserByEmail = async (email: string): Promise<UserRecord> => {
  await initAdmin();
  const adminAuth = getAuth();

  return adminAuth.getUserByEmail(email);
};

export const setCustomUserClaimsFromAdmin = async (
  userId: string,
  claims: Partial<CustomUserClaims>,
  merge: boolean = false,
) => {
  await initAdmin();
  const adminAuth = getAuth();

  if (!merge) {
    return adminAuth.setCustomUserClaims(userId, claims);
  }

  const user = await adminAuth.getUser(userId);

  console.log(
    'authProviders in setCustomUserClaimsFromAdmin',
    Array.from(
      new Set([
        ...(user.customClaims?.authProviders || []),
        ...(claims.authProviders || []),
      ]),
    ),
  );

  await adminAuth.setCustomUserClaims(userId, {
    ...user.customClaims,
    ...claims,
    authProviders: Array.from(
      new Set([
        ...(user.customClaims?.authProviders || []),
        ...(claims.authProviders || []),
      ]),
    ),
  });
};

export const createUserWithEmail = async (email: string): Promise<string> => {
  try {
    await initAdmin();
    const adminAuth = getAuth();

    const user = await adminAuth.createUser({
      email,
    });

    await setUserDocumentFromAdmin(user.uid, {
      email,
      signupDate: new Date(),
      lastLogin: new Date(),
      signupMethods: ['emailAndPassword'],
    });

    await setCustomUserClaimsFromAdmin(
      user.uid,
      { isPasswordSet: false, authProviders: ['password'] },
      true,
    );

    const token = await adminAuth.createCustomToken(user.uid);
    return token;
  } catch (error) {
    console.log('error', error);
    throw new Error(error as string);
  }
};

export const setUserPassword = async (
  userId: string,
  password: string,
): Promise<void> => {
  await initAdmin();
  const adminAuth = getAuth();

  await adminAuth.updateUser(userId, {
    password,
  });
};
