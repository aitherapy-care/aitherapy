import type { FieldValue } from 'firebase/firestore';

import type { Plan } from '@/app/lib/stripe';

type SignupMethod = 'emailAndPassword' | 'google';

export interface FirebaseUser {
  email: string | FieldValue;
  subscriptionActive: boolean;
  subscriptionEndDate: Date;
  subscriptionStartDate: Date;
  plan: Plan;
  signupDate: FieldValue;
  lastLogin: FieldValue | Date;
  signupMethods: SignupMethod[] | FieldValue;
}
