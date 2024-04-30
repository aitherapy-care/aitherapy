import type { Stripe } from 'stripe';

type Plan = 'monthly' | 'annual';

export type PlanDetails = {
  email?: string;
  plan?: Plan;
};

export type CheckoutSessionMetadata = Stripe.Metadata & {
  plan?: string;
}

export type CheckoutSessionCreateParams = Stripe.Checkout.SessionCreateParams & {
  metadata: CheckoutSessionMetadata;
}

export type BillingPortalDetails = {
  email: string;
}