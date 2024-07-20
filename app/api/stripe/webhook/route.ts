import { NextRequest, NextResponse } from 'next/server';

import { Stripe } from 'stripe';

import {
  getProcessedStripeEvent,
  setProcessedStripeEvent,
} from '@lib/firebase/admin/firestore';
import type { EventHandler } from '@lib/stripe';

import {
  getStripeEventFromRequest,
  handleCheckoutSessionCompleted,
  handleCustomerDeleted,
  handleCustomerSubscriptionDeleted,
  handleCustomerSubscriptionUpdated,
} from './helpers';

const eventHandlerMap: Partial<Record<Stripe.Event.Type, EventHandler<any>>> = {
  'checkout.session.completed': handleCheckoutSessionCompleted,
  'checkout.session.async_payment_succeeded': handleCheckoutSessionCompleted,
  'customer.subscription.updated': handleCustomerSubscriptionUpdated,
  'customer.subscription.deleted': handleCustomerSubscriptionDeleted,
  'customer.deleted': handleCustomerDeleted,
};

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const event = await getStripeEventFromRequest(req);
    console.log('event received', event);

    const processedEvent = await getProcessedStripeEvent(event.id);

    if (processedEvent.exists) {
      return new Response(null, { status: 200 });
    }

    if (!('customer' in event.data.object)) {
      throw new Error('Customer is not present in the event object');
    }

    setProcessedStripeEvent(event.id, event.data.object.customer as string);

    if (!(event.type in eventHandlerMap) || !eventHandlerMap[event.type]) {
      console.log(`Unhandled event type ${event.type}`);
      return new Response(null, { status: 200 });
    }

    const handler = eventHandlerMap[event.type] as EventHandler<any>;
    handler(event.data.object);

    return new Response(null, {
      status: 200,
      headers: req.headers,
    });
  } catch (error) {
    console.error(error);
    return new Response(null, { status: 500 });
  }
}
