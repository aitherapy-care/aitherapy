import { AitStripe } from './stripe';
import type {
  BillingPortalDetails,
  CheckoutSession,
  CheckoutSessionCreateParams,
  CheckoutSessionMetadata,
  EventHandler,
  Plan,
  PlanDetails,
} from './types';

export { trialPeriodDays } from './config';
export type {
  BillingPortalDetails,
  CheckoutSession,
  CheckoutSessionCreateParams,
  CheckoutSessionMetadata,
  EventHandler,
  Plan,
  PlanDetails,
};
export default AitStripe;
