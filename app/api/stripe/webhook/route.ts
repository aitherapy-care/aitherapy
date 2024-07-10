import { NextRequest, NextResponse } from 'next/server';

import { doc, setDoc } from 'firebase/firestore';
import type { Stripe } from 'stripe';

import { db } from '@lib/firebase';
import type { CheckoutSession } from '@lib/stripe';
import AitStripe from '@lib/stripe';

import { handleCheckoutSessionCompleted, handleCustomerDeleted, handleCustomerSubscriptionDeleted, handleCustomerSubscriptionUpdated } from './helpers';

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const headers = req.headers;
    const sig = headers.get('stripe-signature') || '';

    let event: Stripe.Event;

    const bufferString = await req.text();
    const body = bufferString;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    // --- CONFIGURATION FOR TESTING ---
    // const header = AitStripe.webhooks.generateTestHeaderString({
    //   payload: body,
    //   secret: endpointSecret,
    // });

    // event = AitStripe.webhooks.constructEvent(body, header, endpointSecret);
    // --- END CONFIGURATION FOR TESTING ---

    event = AitStripe.webhooks.constructEvent(body, sig, endpointSecret);
    if (!("customer" in event.data.object)) { 
      throw new Error("Customer is not present in the event object");
    }

    switch (event.type) {
      case 'checkout.session.completed': {
        const checkoutSession = event.data.object as CheckoutSession;
        handleCheckoutSessionCompleted(checkoutSession);
        
        break;
      }
      case 'customer.subscription.updated': {
        const updatedSubscription = event.data.object;
        console.log('updatedSubscription', updatedSubscription);
        handleCustomerSubscriptionUpdated(updatedSubscription);

        break;
      }
      case 'customer.subscription.deleted': {
        const deletedSubscription = event.data.object;
        handleCustomerSubscriptionDeleted(deletedSubscription);

        break;
      }
      case 'customer.deleted': {
        const deletedCustomer = event.data.object;
        handleCustomerDeleted(deletedCustomer);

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
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
