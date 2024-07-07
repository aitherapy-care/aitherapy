import Stripe from 'stripe';

const environment: Environment = process.env.ENVIRONMENT as Environment;
const stripeKey =
  environment === 'staging' || environment === 'development'
    ? process.env.STRIPE_TEST_SECRET_KEY!
    : process.env.STRIPE_SECRET_KEY!;

export const AitStripe = new Stripe(stripeKey, {
  typescript: true,
});
