import { NextRequest } from 'next/server';

import AitStripe from '@lib/stripe';

import {
  getCheckoutSessionCreateParams,
  getPlanDetailsFromRequest,
} from './helpers';

const loginUrl = `${process.env.NEXT_PUBLIC_APP_URL}/login`;
const successUrl = `${process.env.NEXT_PUBLIC_APP_URL}`;
const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/subscribe`;

export async function GET() {
  const headers: HeadersInit = {
    Location: loginUrl,
  };

  return new Response(null, {
    status: 302,
    headers,
  });
}

export async function POST(req: NextRequest) {
  try {
    const { email: customerEmail = '', plan = '' } =
      await getPlanDetailsFromRequest(req);

    const checkoutParams = await getCheckoutSessionCreateParams({
      plan,
      customerEmail,
      successUrl,
      returnUrl,
    });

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
