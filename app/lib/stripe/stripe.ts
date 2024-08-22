import Stripe from 'stripe';

const stripeKey = process.env.STRIPE_SECRET_KEY!;

export const AitStripe = new Stripe(stripeKey, {
  typescript: true,
});
