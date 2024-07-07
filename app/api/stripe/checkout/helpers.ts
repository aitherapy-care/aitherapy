import { NextRequest } from 'next/server';

import { CheckoutSessionCreateParams, Plan, PlanDetails } from '../types';
import AitStripe, { trialPeriodDays } from '@/app/lib/stripe';

const environment: Environment = process.env.ENVIRONMENT as Environment;

const getPriceId = (plan: Plan | '') => {
  if (!plan.length) return '';

  if (environment === 'staging' || environment === 'development') {
    return plan === 'monthly'
      ? process.env.STRIPE_TEST_MONTHLY_PRICE_ID!
      : process.env.STRIPE_TEST_ANNUAL_PRICE_ID!;
  }

  return plan === 'monthly'
    ? process.env.STRIPE_MONTHLY_PRICE_ID!
    : process.env.STRIPE_ANNUAL_PRICE_ID!;
};

const getCustomerId = async (customerEmail: string) => {
  // Check if user exists in Stripe by email.
  const customerList = await AitStripe.customers.list({
    email: customerEmail,
  });

  // If customer exists, retrieve their Stripe ID.
  const customerId = customerList.data[0]?.id;

  return customerId;
};

const baseCheckoutParams: Partial<CheckoutSessionCreateParams> = {
  mode: 'subscription',
  allow_promotion_codes: true,
  subscription_data: {
    trial_period_days: trialPeriodDays,
  },
  payment_method_collection: 'always',
};

type CheckoutSessionInfo = {
  plan: Plan | '';
  customerEmail: string;
  successUrl: string;
  returnUrl: string;
};

type SpecializedCheckoutSessionInfo = {
  priceId: string;
  customerId: string;
} & CheckoutSessionInfo;

const generateSpecializedCheckoutParams = ({
  customerEmail,
  plan,
  successUrl,
  priceId,
  customerId,
  returnUrl,
}: SpecializedCheckoutSessionInfo): CheckoutSessionCreateParams => ({
  ...baseCheckoutParams,
  success_url: successUrl,
  cancel_url: returnUrl,
  line_items: [
    {
      price: priceId,
      quantity: 1,
    },
  ],
  metadata: {
    plan,
  },
  ...(customerId
    ? { customer: customerId }
    : { customer_email: customerEmail }),
});

export const getCheckoutSessionCreateParams = async (
  checkoutSessionInfo: CheckoutSessionInfo,
): Promise<CheckoutSessionCreateParams> => {
  const priceId = getPriceId(checkoutSessionInfo.plan);
  const customerId = await getCustomerId(checkoutSessionInfo.customerEmail);

  return generateSpecializedCheckoutParams({
    priceId,
    customerId,
    ...checkoutSessionInfo,
  });
};

export const getPlanDetailsFromRequest = async (
  req: NextRequest,
): Promise<PlanDetails> => {
  const bufferString = await req.text();

  // Parse the string as form data
  const formData = new URLSearchParams(bufferString);

  return Object.fromEntries(formData.entries());
};
