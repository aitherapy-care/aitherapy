import { NextRequest } from 'next/server';

import type {
  CheckoutSessionCreateParams,
  Plan,
  PlanDetails,
} from '@lib/stripe';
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

const hasCustomerUsedPromotionCode = async (
  customerId: string,
  promotionCode: string,
) => {
  if (!customerId) return false;

  const subscriptionsOfCustomer = await AitStripe.subscriptions.list({
    customer: customerId,
    status: 'all',
    limit: 100,
  });

  return subscriptionsOfCustomer.data.some(subscription => {
    return promotionCode === subscription.discount?.promotion_code;
  });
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
  hasUsedPromotionCode: boolean;
  plan: Plan;
  priceId: string;
  fprVisitorId: string;
  firebaseUID: string;
};

const generatePersonalizedCheckoutParams = ({
  customerEmail,
  plan,
  priceId,
  customerId,
  hasUsedPromotionCode,
  fprVisitorId,
  firebaseUID,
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
    firebaseUID,
    ...(hasUsedPromotionCode
      ? { usedPromotionCode: currentPromotionCode }
      : {}),
    ...(fprVisitorId ? { fp_tid: fprVisitorId } : {}),
  },
  subscription_data: {
    metadata: { firebaseUID },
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
  const {
    email: customerEmail = '',
    plan,
    userId,
  } = await getPlanDetailsFromRequest(req);

  const priceId = getPriceId(plan);
  const customerId = await getCustomerId(customerEmail);
  const hasUsedPromotionCode = await hasCustomerUsedPromotionCode(
    customerId,
    currentPromotionCode,
  );

  return generatePersonalizedCheckoutParams({
    priceId,
    customerId,
    customerEmail,
    plan,
    hasUsedPromotionCode,
    fprVisitorId: req.cookies.get('_fprom_tid')?.value || '',
    firebaseUID: userId,
  });
};
