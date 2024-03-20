import { doc, getDoc } from 'firebase/firestore';

import { db } from '@lib/firebase';

export const getIsUserSubscribed = async (userMail: string) => {
  const userRef = doc(db, 'users', userMail);
  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    return false;
  }

  return await userSnapshot.data().subscriptionActive;
};
