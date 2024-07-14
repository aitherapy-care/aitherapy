import { getAuth, UserRecord } from 'firebase-admin/auth';

import { initAdmin } from './firebase';

export const getUserByEmail = async (email: string): Promise<UserRecord> => {
  await initAdmin();
  const adminAuth = getAuth();

  return adminAuth.getUserByEmail(email);
};
