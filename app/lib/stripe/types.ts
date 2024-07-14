import type { Stripe } from 'stripe';

export type Plan = 'monthly' | 'annual';

export type PlanDetails = {
  email: string;
  plan: Plan;
};

export type CheckoutSessionMetadata = Stripe.Metadata & {
  plan?: Plan;
};

export type CheckoutSession = Omit<Stripe.Checkout.Session, 'metadata'> & {
  metadata: CheckoutSessionMetadata;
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

type HandledEventTypeData =
  | Stripe.Customer
  | Stripe.Subscription
  | CheckoutSession;

export type EventHandler<TData extends HandledEventTypeData> = (
  eventData: TData,
) => Promise<void>;
