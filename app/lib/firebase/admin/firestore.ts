import {
  DocumentReference,
  DocumentSnapshot,
  getFirestore,
  SetOptions,
} from 'firebase-admin/firestore';

import type { FirebaseUser } from '../types';
import { initAdmin } from './firebase';

const USERS_COLLECTION_NAME = 'users';

// -------------------- users --------------------
export const setUserDocumentFromAdmin = async (
  userId: string,
  data: Partial<FirebaseUser>,
  options: SetOptions = { merge: true },
) => {
  await initAdmin();
  const firestore = getFirestore();
  const userReference = firestore
    .collection(USERS_COLLECTION_NAME)
    .doc(userId) as DocumentReference<FirebaseUser>;

  userReference.set(data, options);
};

export const getUserDocumentFromAdmin = async (
  userId: string,
): Promise<DocumentSnapshot<FirebaseUser>> => {
  await initAdmin();
  const firestore = getFirestore();
  const userReference = firestore
    .collection(USERS_COLLECTION_NAME)
    .doc(userId) as DocumentReference<FirebaseUser>;

  const userDocument = await userReference.get();

  return userDocument;
};

export const getUserDBFieldFromAdmin = async (
  userId: string,
  fieldPath: keyof FirebaseUser,
): Promise<Partial<FirebaseUser>> => {
  const userDocument = await getUserDocumentFromAdmin(userId);
  const retrievedData = userDocument.get(fieldPath);

  return retrievedData;
};
