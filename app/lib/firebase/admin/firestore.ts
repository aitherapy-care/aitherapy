import {
  DocumentReference,
  DocumentSnapshot,
  getFirestore,
  SetOptions,
} from 'firebase-admin/firestore';

import { FirebaseStripeEvent, FirebaseUser } from '../types';
import { initAdmin } from './firebase';

export const getProcessedStripeEvent = async (
  eventId: string,
): Promise<DocumentSnapshot<FirebaseStripeEvent>> => {
  await initAdmin();
  const firestore = getFirestore();
  const eventReference = firestore
    .collection('stripeEvents')
    .doc(eventId) as DocumentReference<FirebaseStripeEvent>;

  return eventReference.get();
};

export const setProcessedStripeEvent = async (
  eventId: string,
  stripeCustomerId: string,
): Promise<void> => {
  await initAdmin();
  const firestore = getFirestore();
  const eventReference = firestore
    .collection('stripeEvents')
    .doc(eventId) as DocumentReference<FirebaseStripeEvent>;

  eventReference.set(
    {
      processedAt: new Date(),
      stripeCustomerId,
    },
    { merge: true },
  );
};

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

export const getUserDocumentByUserIdFromAdmin = async (
  userId: string,
): Promise<DocumentSnapshot<FirebaseUser>> => {
  await initAdmin();
  const firestore = getFirestore();
  const userReference = firestore
    .collection('users')
    .doc(userId) as DocumentReference<FirebaseUser>;

  return userReference.get();
};
