import { getAuth, UserRecord } from 'firebase-admin/auth';

import { initAdmin } from './firebase';
import { setUserDocumentFromAdmin } from './firestore';

export const getUserByEmail = async (email: string): Promise<UserRecord> => {
  await initAdmin();
  const adminAuth = getAuth();

  return adminAuth.getUserByEmail(email);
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

    const token = await adminAuth.createCustomToken(user.uid);
    return token;
  } catch (error) {
    throw error;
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
