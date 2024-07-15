import {
  DocumentReference,
  DocumentSnapshot,
  getFirestore,
} from 'firebase-admin/firestore';

import { FirebaseStripeEvent } from '../types';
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
