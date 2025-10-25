import {
  doc,
  type DocumentReference,
  type DocumentSnapshot,
  getDoc,
  getFirestore,
  setDoc,
  type SetOptions,
} from 'firebase/firestore';

import { firebaseApp } from './firebase';
import type { FirebaseUser } from './types';

const db = getFirestore(firebaseApp);

const USERS_COLLECTION_NAME = 'users';
const REFERRAL_CODES_COLLECTION_NAME = 'referralCodes';

// -------------------- users --------------------
const getUserDocumentReferenceByUserId = (
  uid: string,
): DocumentReference<FirebaseUser> =>
  doc(db, USERS_COLLECTION_NAME, uid) as DocumentReference<FirebaseUser>;

export const getUserDocumentByUserId = (
  uid: string,
): Promise<DocumentSnapshot<FirebaseUser>> =>
  getDoc(getUserDocumentReferenceByUserId(uid));

export const setUserDocument = (
  uid: string,
  data: Partial<FirebaseUser>,
  options: SetOptions = { merge: true },
) => setDoc(getUserDocumentReferenceByUserId(uid), data, options);

// -------------------- referralCodes --------------------
// const getReferralCodeDocumentReference = (
//   referralCode: string,
// ): DocumentReference<FirebaseReferralCode> =>
//   doc(
//     db,
//     REFERRAL_CODES_COLLECTION_NAME,
//     referralCode,
//   ) as DocumentReference<FirebaseReferralCode>;

// export const getReferralCodeDocument = (
//   referralCode: string,
// ): Promise<DocumentSnapshot<FirebaseReferralCode>> =>
//   getDoc(getReferralCodeDocumentReference(referralCode));

// export const setReferralCodeDocument = (
//   referralCode: string,
//   data: Partial<FirebaseReferralCode>,
//   options: SetOptions = { merge: true },
// ) => setDoc(getReferralCodeDocumentReference(referralCode), data, options);
