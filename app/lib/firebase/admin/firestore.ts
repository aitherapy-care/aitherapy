import {
  DocumentReference,
  getFirestore,
  SetOptions,
} from 'firebase-admin/firestore';

import { FirebaseUser } from '../types';
import { initAdmin } from './firebase';

export const setUserDocumentFromAdmin = async (
  userId: string,
  data: Partial<FirebaseUser>,
  options: SetOptions = { merge: true },
): Promise<void> => {
  await initAdmin();
  const firestore = getFirestore();
  const userReference = firestore
    .collection('users')
    .doc(userId) as DocumentReference<FirebaseUser>;

  userReference.set(data, options || {});
};
