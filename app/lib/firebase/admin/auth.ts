import { getAuth } from 'firebase-admin/auth';

import { CustomUserClaims } from '../types';
import { initAdmin } from './firebase';
import { setUserDocumentFromAdmin } from './firestore';

const setCustomUserClaimsFromAdmin = async (
  userId: string,
  claims: Partial<CustomUserClaims>,
  merge: boolean = true,
) => {
  try {
    await initAdmin();
    const adminAuth = getAuth();

    if (!merge) {
      return adminAuth.setCustomUserClaims(userId, claims);
    }

    const user = await adminAuth.getUser(userId);

    await adminAuth.setCustomUserClaims(userId, {
      ...user.customClaims,
      ...claims,
    });
  } catch (error) {
    throw error;
  }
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

    await setCustomUserClaimsFromAdmin(user.uid, {
      isPasswordSet: false,
      authProviders: ['password'],
    });

    const token = await adminAuth.createCustomToken(user.uid);
    return token;
  } catch (error) {
    console.error('error', error);
    throw new Error(error as string);
  }
};

export const setUserPassword = async (
  userId: string,
  password: string,
): Promise<string> => {
  await initAdmin();
  const adminAuth = getAuth();

  await adminAuth.updateUser(userId, {
    password,
  });

  await setCustomUserClaimsFromAdmin(userId, { isPasswordSet: true });

  const token = await adminAuth.createCustomToken(userId);
  return token;
};

export const getUserIdFromAdmin = async (
  userEmail: string,
): Promise<string> => {
  try {
    await initAdmin();
    const adminAuth = getAuth();

    const uid = (await adminAuth.getUserByEmail(userEmail)).uid;

    return uid;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
