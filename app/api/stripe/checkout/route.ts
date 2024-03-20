import { NextRequest, NextResponse } from 'next/server';

import AitStripe from '@lib/stripe';

import type { CheckoutSessionCreateParams, PlanDetails } from '../types';

export async function GET() {
  const signinUrl = `${process.env.NEXT_PUBLIC_APP_URL}/signin`;

  const headers: HeadersInit = {
    Location: signinUrl,
  };

  return new Response(null, {
    status: 302,
    headers,
  });
}

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const bufferString = await req.text();

    // Parse the string as form data
    const formData = new URLSearchParams(bufferString);

    const body: PlanDetails = Object.fromEntries(formData.entries());
    const { email: customerEmail = '', plan = '' } = body;

    // Check if user exists in Stripe by email.
    const customerList = await AitStripe.customers.list({
      email: customerEmail,
    });

    // If customer exists, retrieve their Stripe ID.
    const customerId = customerList.data[0]?.id;

    const successUrl = `${process.env.NEXT_PUBLIC_APP_URL}/home`;
    const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`;

    const environment = process.env.ENVIRONMENT;
    let priceId;

    if (environment === 'staging') {
      priceId =
        plan === 'monthly'
          ? process.env.STRIPE_TEST_MONTHLY_PRICE_ID!
          : process.env.STRIPE_TEST_ANNUAL_PRICE_ID!;
    } else {
      priceId =
        plan === 'monthly'
          ? process.env.STRIPE_MONTHLY_PRICE_ID!
          : process.env.STRIPE_ANNUAL_PRICE_ID!;
    }

    const checkoutParams: CheckoutSessionCreateParams = {
      success_url: successUrl,
      cancel_url: returnUrl,
      mode: 'subscription',
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
      metadata: {
        plan,
      },
      subscription_data: {
        trial_period_days: 30,
      },
      payment_method_collection: 'always',
    };

    if (customerId) {
      checkoutParams.customer = customerId;
    } else {
      checkoutParams.customer_email = customerEmail;
    }

    const checkoutSession =
      await AitStripe.checkout.sessions.create(checkoutParams);

    const checkoutUrl = checkoutSession.url!;

    const headers: HeadersInit = {
      Location: checkoutUrl as string,
    };

    return new Response(null, {
      status: 302,
      headers: headers,
    });
  } catch (error) {
    console.log(error);
    return new Response(null, { status: 500 });
  }
}
