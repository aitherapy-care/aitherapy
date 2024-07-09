import { NextRequest } from 'next/server';

import { returnUrl, successUrl } from './config';

import { CheckoutSessionCreateParams, Plan, PlanDetails } from '../../../lib/stripe/types';
import AitStripe, { trialPeriodDays } from '@/app/lib/stripe';

const getPriceId = (plan: Plan) => {
  const environment = process.env.ENVIRONMENT as Environment;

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

// base checkout parameters - same for all customers
const baseCheckoutParams: Partial<CheckoutSessionCreateParams> = {
  mode: 'subscription',
  allow_promotion_codes: true,
  subscription_data: {
    trial_period_days: trialPeriodDays,
  },
  payment_method_collection: 'always',
  success_url: successUrl,
  cancel_url: returnUrl,
};

// personalized checkout sesion parameters - may vary for each customer
type PersonalizedCheckoutSessionInfo = {
  customerId: string;
  customerEmail: string;
  plan: Plan;
  priceId: string;
};

const generatePersonalizedCheckoutParams = ({
  customerEmail,
  plan,
  priceId,
  customerId,
}: PersonalizedCheckoutSessionInfo): CheckoutSessionCreateParams => ({
  ...baseCheckoutParams,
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

const getPlanDetailsFromRequest = async (
  req: NextRequest,
): Promise<PlanDetails> => {
  const bufferString = await req.text();

  // Parse the string as form data
  const formData = new URLSearchParams(bufferString);

  return Object.fromEntries(formData.entries()) as PlanDetails;
};

export const getCheckoutSessionCreateParamsFromRequest = async (
  req: NextRequest,
): Promise<CheckoutSessionCreateParams> => {
  const { email: customerEmail = '', plan } =
    await getPlanDetailsFromRequest(req);

  const priceId = getPriceId(plan);
  const customerId = await getCustomerId(customerEmail);

  return generatePersonalizedCheckoutParams({
    priceId,
    customerId,
    customerEmail,
    plan,
  });
};
