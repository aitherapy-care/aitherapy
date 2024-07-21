import { AitStripe } from './stripe';
import type {
  BillingPortalDetails,
  CheckoutSessionCreateParams,
  Plan,
  PlanDetails,
} from './types';

export { trialPeriodDays } from './config';

export type {
  BillingPortalDetails,
  CheckoutSessionCreateParams,
  Plan,
  PlanDetails,
};

export default AitStripe;
