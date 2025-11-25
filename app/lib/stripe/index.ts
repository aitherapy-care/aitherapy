import { AitStripe } from './stripe';
import type {
  BillingPortalDetails,
  CheckoutSessionCreateParams,
  Plan,
} from './types';

export { trialPeriodDays } from './config';

export type { BillingPortalDetails, CheckoutSessionCreateParams, Plan };

export default AitStripe;
