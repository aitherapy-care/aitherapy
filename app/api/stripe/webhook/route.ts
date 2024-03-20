import { NextRequest, NextResponse } from 'next/server';

import { doc, setDoc } from 'firebase/firestore';

import { db } from '@lib/firebase';
import AitStripe from '@lib/stripe';

import type { CheckoutSessionMetadata } from '../types';

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const headers = req.headers;
    const sig = headers.get('stripe-signature') || '';
    console.log('sig', sig);

    let event;

    const bufferString = await req.text();
    const body = bufferString;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    event = AitStripe.webhooks.constructEvent(body, sig, endpointSecret);

    switch (event.type) {
      case 'checkout.session.completed': {
        const checkoutSession = event.data.object;

        const customerEmail = checkoutSession.customer_details?.email || '';
        const { plan } = checkoutSession.metadata as CheckoutSessionMetadata;

        const userRef = doc(db, 'users', customerEmail);
        await setDoc(
          userRef,
          {
            subscriptionActive: true,
            subscriptionEndDate: new Date().setMonth(
              new Date().getMonth() + (plan === 'monthly' ? 1 : 12),
            ),
            subscriptionStartDate: new Date(),
            plan,
          },
          { merge: true },
        );
        break;
      }
      default: {
        console.log(`Unhandled event type ${event.type}`);
        break;
      }
    }

    return new Response(null, {
      status: 200,
      headers,
    });
  } catch (error) {
    console.log(error);
    return new Response(null, { status: 500 });
  }
}
