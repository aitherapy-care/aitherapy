import { signOut } from 'firebase/auth';

import { auth } from './firebase/auth';
import { Plan } from './stripe';

const environment = process.env.ENVIRONMENT as Environment;

export const loginUserWithIdToken = async (idToken: string) => {
  if (!idToken) return;

  await fetch('/api/login', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
};

export const signoutUser = async () => {
  await signOut(auth);
  await fetch('/api/logout');
};

export const getPriceId = (plan: Plan) => {
  if (environment === 'staging' || environment === 'development') {
    return plan === 'monthly'
      ? process.env.STRIPE_TEST_MONTHLY_PRICE_ID!
      : process.env.STRIPE_TEST_ANNUAL_PRICE_ID!;
  }

  return plan === 'monthly'
    ? process.env.STRIPE_MONTHLY_PRICE_ID!
    : process.env.STRIPE_ANNUAL_PRICE_ID!;
};

export const getPlanFromId = (planId: string) => {
  if (environment === 'staging' || environment === 'development') {
    return planId === process.env.STRIPE_TEST_MONTHLY_PRICE_ID
      ? 'monthly'
      : 'annual';
  } else {
    return planId === process.env.STRIPE_MONTHLY_PRICE_ID
      ? 'monthly'
      : 'annual';
  }
};
