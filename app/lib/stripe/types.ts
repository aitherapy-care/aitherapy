import type { Stripe } from 'stripe';

export type Plan = 'monthly' | 'annual';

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
