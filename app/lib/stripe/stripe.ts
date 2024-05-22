import Stripe from 'stripe';

const environment = process.env.ENVIRONMENT;
const stripeKey =
  environment === 'staging'
    ? process.env.STRIPE_TEST_SECRET_KEY!
    : process.env.STRIPE_SECRET_KEY!;

export const AitStripe = new Stripe(stripeKey, {
  typescript: true,
});
