import type { NextApiRequest, NextApiResponse } from 'next';

import type { Stripe } from 'stripe';

import AitStripe from '@lib/stripe';

type Plan = 'monthly' | 'annual';

type PlanDetails = {
  email: string;
  plan: Plan;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method === 'GET') {
    const signinUrl = `${process.env.NEXT_PUBLIC_APP_URL}/signin`;

    res.status(302).redirect(signinUrl).setHeader('Location', signinUrl);
  } else if (req.method === 'POST') {
    try {
      const { email: customerEmail, plan }: PlanDetails = req.body;

      const customer = await AitStripe.customers.retrieve(customerEmail);

      const successUrl = `${process.env.NEXT_PUBLIC_APP_URL}/home`;
      const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`;
      const priceId =
        plan === 'monthly'
          ? process.env.STRIPE_MONTHLY_PRICE_ID
          : process.env.STRIPE_ANNUAL_PRICE_ID;

      const checkoutParams: Stripe.Checkout.SessionCreateParams = {
        success_url: successUrl,
        cancel_url: returnUrl,
        mode: 'subscription',
        customer_email: customerEmail,
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        ...(customer && { customer: customer.id }),
      };

      const checkoutSession =
        await AitStripe.checkout.sessions.create(checkoutParams);

      const checkoutUrl = checkoutSession.url!;
      res.redirect(checkoutUrl).setHeader('Location', checkoutUrl);
    } catch (error) {
      console.log(error);
      res.status(500).end();
    }
  }
}
