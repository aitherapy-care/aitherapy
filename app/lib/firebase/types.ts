import type { FieldValue } from 'firebase/firestore';

import type { Plan } from '@lib/stripe';

type SignupMethod = 'emailAndPassword' | 'google' | 'apple';

export interface FirebaseUser {
  email: string | FieldValue;
  name: string;
  isSubscriptionActive: boolean;
  subscriptionEndDate: Date;
  subscriptionStartDate: Date;
  plan: Plan;
  signupDate: FieldValue | Date;
  lastLogin: FieldValue | Date;
  signupMethods: SignupMethod[] | FieldValue;
  playgroundThreadId: string;
  mainChatThreadId: string;
  // referralCode: string;
  // remainingFreePremiumDays: number;
  // fingerprint: string;
}

// export interface FirebaseReferralCode {
//   uid: string;
//   fingerprint: string;
// }

export interface FirebaseAdminAppParams {
  projectId: string;
  clientEmail: string;
  storageBucket: string;
  privateKey: string;
}

export interface CustomUserClaims {
  isSubscriber: boolean;
  isPasswordSet: boolean;
  authProviders: AuthProvider[];
}

export interface FirebaseStripeEvent {
  processedAt: FieldValue | Date;
  stripeCustomerId: string;
}
