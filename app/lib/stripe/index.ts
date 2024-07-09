import { AitStripe } from './stripe';
import type {
  BillingPortalDetails,
  CheckoutSession,
  CheckoutSessionCreateParams,
  CheckoutSessionMetadata,
  Plan,
  PlanDetails,
} from './types';

export { trialPeriodDays } from './config';
export type {
  BillingPortalDetails,
  CheckoutSession,
  CheckoutSessionCreateParams,
  CheckoutSessionMetadata,
  Plan,
  PlanDetails,
};
export default AitStripe;
