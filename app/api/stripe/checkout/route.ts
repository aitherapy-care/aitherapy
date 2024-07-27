import { NextRequest } from 'next/server';

import AitStripe from '@lib/stripe';

import { loginUrl } from './config';

import { getCheckoutSessionCreateParamsFromRequest } from './helpers';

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

    console.log('checkoutParams', checkoutParams);

    const checkoutSession =
      await AitStripe.checkout.sessions.create(checkoutParams);

    const checkoutUrl = checkoutSession.url!;

    console.log('checkout started @ url', checkoutUrl);

    const headers: HeadersInit = {
      Location: checkoutUrl as string,
    };

    return new Response(null, {
      status: 302,
      headers: headers,
    });
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
