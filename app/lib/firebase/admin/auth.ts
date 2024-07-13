import { getAuth, UserRecord } from 'firebase-admin/auth';

import { initAdmin } from './firebase';

export const adminAuth = getAuth();

export const getUserByEmail = async (email: string): Promise<UserRecord> => {
  await initAdmin();

  return adminAuth.getUserByEmail(email);
};
