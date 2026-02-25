import { NextRequest } from 'next/server';

import AitStripe from '@lib/stripe';

import { getBillingPortalSessionCreateParamsFromRequest } from './helpers';

export const runtime = 'edge';

export async function GET() {
  const loginUrl = `${process.env.NEXT_PUBLIC_APP_URL}/login`;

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
    const portalParams =
      await getBillingPortalSessionCreateParamsFromRequest(req);

      console.log('portalParams :>> ', portalParams);

    const portalSession =
      await AitStripe.billingPortal.sessions.create(portalParams);

    const portalUrl = portalSession.url;

    return new Response(JSON.stringify({ portalUrl }));
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
