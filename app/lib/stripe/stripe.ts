import Stripe from 'stripe';

export const AitStripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
});
