import { NextRequest } from 'next/server';

import type { CheckoutSessionCreateParams, Plan } from '@lib/stripe';
import AitStripe from '@lib/stripe';

import { currentPromotionCode, returnUrl, successUrl } from './config';

export const getPriceId = (plan: Plan) => {
  if (plan === 'monthly') return process.env.STRIPE_MONTHLY_PRICE_ID!;

  return process.env.STRIPE_ANNUAL_PRICE_ID!;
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
  payment_method_collection: 'always',
  success_url: successUrl,
  cancel_url: returnUrl,
  allow_promotion_codes: true,
  // discounts: [
  //   {
  //     promotion_code: currentPromotionCode,
  //   },
  // ],
};

// personalized checkout sesion parameters - may vary for each customer
type PersonalizedCheckoutSessionInfo = {
  customerId: string;
  customerEmail: string;
  plan: Plan;
  priceId: string;
  firebaseUID: string;
};

const generatePersonalizedCheckoutParams = ({
  customerEmail,
  plan,
  priceId,
  customerId,
  firebaseUID,
}: PersonalizedCheckoutSessionInfo): CheckoutSessionCreateParams => ({
  ...baseCheckoutParams,
  // ...(plan === 'annual'
  //   ? {
  //       discounts: [{ promotion_code: currentPromotionCode }],
  //     }
  //   : { allow_promotion_codes: true }),
  line_items: [
    {
      price: priceId,
      quantity: 1,
    },
  ],
  metadata: {
    plan,
    firebaseUID,
  },
  subscription_data: {
    metadata: { firebaseUID },
  },
  ...(customerId
    ? { customer: customerId }
    : { customer_email: customerEmail }),
});

export const getCheckoutSessionCreateParamsFromRequest = async (
  req: NextRequest,
): Promise<CheckoutSessionCreateParams> => {
  const { email: customerEmail = '', plan, userId } = await req.json();

  const priceId = getPriceId(plan);
  const customerId = await getCustomerId(customerEmail);

  return generatePersonalizedCheckoutParams({
    priceId,
    customerId,
    customerEmail,
    plan,
    firebaseUID: userId,
  });
};
