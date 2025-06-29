import type { Stripe } from 'stripe';

export type Plan = 'monthly' | 'annual';

export type PlanDetails = {
  email: string;
  userId: string;
  plan: Plan;
};

type CheckoutSessionMetadata = Stripe.Metadata & {
  plan?: Plan;
  usedPromotionCode?: string;
};

export type CheckoutSessionCreateParams = Omit<
  Stripe.Checkout.SessionCreateParams,
  'metadata'
> & {
  metadata: CheckoutSessionMetadata;
};

export type BillingPortalDetails = {
  email: string;
};
