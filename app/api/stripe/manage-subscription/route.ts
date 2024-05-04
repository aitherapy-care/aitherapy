import { NextRequest, NextResponse } from 'next/server';

import type { Stripe } from 'stripe';

import AitStripe from '@lib/stripe';

import type { BillingPortalDetails } from '../types';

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
    const body: BillingPortalDetails = await req.json();
    const { email: customerEmail = '' } = body;

    // Check if user exists in Stripe by email.
    const customerList = await AitStripe.customers.list({
      email: customerEmail,
    });

    // If customer exists, retrieve their Stripe ID.
    const customerId = customerList.data[0]?.id;

    const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/home`;

    const portalParams: Stripe.BillingPortal.SessionCreateParams = {
      customer: customerId,
      return_url: returnUrl,
    };

    const portalSession =
      await AitStripe.billingPortal.sessions.create(portalParams);

    const portalUrl = portalSession.url!;

    return new Response(JSON.stringify({ portalUrl }));
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
