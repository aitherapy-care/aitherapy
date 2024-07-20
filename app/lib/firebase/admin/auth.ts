import { getAuth, UserRecord } from 'firebase-admin/auth';

import { CustomUserClaims } from '../types';
import { initAdmin } from './firebase';
import { setUserDocumentFromAdmin } from './firestore';

export const getUserByEmailFromAdmin = async (
  email: string,
): Promise<UserRecord> => {
  await initAdmin();
  const adminAuth = getAuth();

  try {
    const user = await adminAuth.getUserByEmail(email);

    if (!user) {
      throw new Error('User not found with email: ' + email);
    }

    return user;
  } catch (error) {
    console.error('error', error);
    throw error;
  }
};

export const setCustomUserClaimsFromAdmin = async (
  userId: string,
  claims: Partial<CustomUserClaims>,
  merge: boolean = false,
) => {
  console.log('setting custom user claims in firebase admin');
  try {
    await initAdmin();
    const adminAuth = getAuth();

    if (!merge) {
      return adminAuth.setCustomUserClaims(userId, claims);
    }

    const user = await adminAuth.getUser(userId);
    console.log('user retrieved from firebase admin auth', user);

    await adminAuth.setCustomUserClaims(userId, {
      ...user.customClaims,
      ...claims,
    });

    console.log('custom user claims successfully set');
  } catch (error) {
    console.log('error setting custom user claims', error);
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

    await setCustomUserClaimsFromAdmin(
      user.uid,
      { isPasswordSet: false, authProviders: ['password'] },
      true,
    );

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

  await setCustomUserClaimsFromAdmin(userId, { isPasswordSet: true }, true);

  const token = await adminAuth.createCustomToken(userId);
  return token;
};
