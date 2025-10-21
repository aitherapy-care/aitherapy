import { NextRequest } from 'next/server';

import AitStripe from '@lib/stripe';

import { loginUrl } from './config';

import { getCheckoutSessionCreateParamsFromRequest } from './helpers';

export const runtime = 'edge';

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
    const checkoutParams = await getCheckoutSessionCreateParamsFromRequest(req);

    const checkoutSession =
      await AitStripe.checkout.sessions.create(checkoutParams);

    const checkoutUrl = checkoutSession.url!;

    return new Response(JSON.stringify({ checkoutUrl }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
