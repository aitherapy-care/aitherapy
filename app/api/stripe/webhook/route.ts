import { NextRequest, NextResponse } from 'next/server';

import { doc, setDoc } from 'firebase/firestore';
import { getFirestore } from 'firebase-admin/firestore';

import { initAdmin } from '@lib/firebase';
import AitStripe from '@lib/stripe';

import type { CheckoutSessionMetadata } from '../types';

const environment = process.env.ENVIRONMENT;

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const headers = req.headers;
    const sig = headers.get('stripe-signature') || '';

    let event;

    const bufferString = await req.text();
    const body = bufferString;
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    // --- CONFIGURATION FOR TESTING ---
    const header = AitStripe.webhooks.generateTestHeaderString({
      payload: body,
      secret: endpointSecret,
    });

    event = AitStripe.webhooks.constructEvent(body, header, endpointSecret);
    // --- END CONFIGURATION FOR TESTING ---

    // event = AitStripe.webhooks.constructEvent(body, sig, endpointSecret);

    switch (event.type) {
      case 'checkout.session.completed': {
        const checkoutSession = event.data.object;

        const customerEmail = checkoutSession.customer_details?.email || '';
        const { plan } = checkoutSession.metadata as CheckoutSessionMetadata;

        await initAdmin();
        const adminDb = getFirestore();

        const userSnapshot = await adminDb
          .collection('users')
          .doc(customerEmail)
          .get();

        if (!userSnapshot.exists || !userSnapshot.data()) {
          break;
        }

        const userRef = userSnapshot.ref;

        userRef.set(
          {
            subscriptionActive: true,
            subscriptionEndDate: new Date(
              new Date().setMonth(
                new Date().getMonth() + (plan === 'monthly' ? 1 : 12),
              ),
            ),
            subscriptionStartDate: new Date(),
            freeTrial: true,
            plan,
          },
          { merge: true },
        );

        break;
      }
      case 'customer.subscription.updated': {
        const updatedSubscription = event.data.object;
        const isSubscriptionCanceled =
          updatedSubscription.status === 'canceled';
        const planId = updatedSubscription.items.data[0].plan.id;
        let planName;

        if (environment === 'staging') {
          planName =
            planId === process.env.STRIPE_TEST_MONTHLY_PRICE_ID
              ? 'monthly'
              : 'annual';
        } else {
          planName =
            planId === process.env.STRIPE_MONTHLY_PRICE_ID
              ? 'monthly'
              : 'annual';
        }

        const customerId = updatedSubscription.customer as string;

        const customer = await AitStripe.customers.retrieve(customerId);

        if (customer.deleted) {
          break;
        }

        const customerEmail = customer.email || '';
        await initAdmin();
        const adminDb = getFirestore();

        const userSnapshot = await adminDb
          .collection('users')
          .doc(customerEmail)
          .get();

        if (!userSnapshot.exists || !userSnapshot.data()) {
          break;
        }

        if (
          isSubscriptionCanceled ||
          updatedSubscription.cancel_at_period_end
        ) {
          userSnapshot.ref.set(
            {
              subscriptionActive: false,
            },
            { merge: true },
          );
          break;
        }

        const userRef = userSnapshot.ref;
        const {
          plan: currentPlan,
          subscriptionEndDate: currentSubscriptionEndDate,
        } = userSnapshot.data() as { plan: string; subscriptionEndDate: Date };

        const newEndDate =
          currentPlan !== planName
            ? new Date(
                new Date().setMonth(
                  new Date().getMonth() + (planName === 'monthly' ? 1 : 12),
                ),
              )
            : currentSubscriptionEndDate;

        userRef.set(
          {
            subscriptionEndDate: newEndDate,
            freeTrial: false,
            subscriptionStartDate: new Date(),
            plan: planName,
          },
          { merge: true },
        );

        break;
      }
      case 'customer.subscription.deleted': {
        const deletedSubscription = event.data.object;
        const customerId = deletedSubscription.customer as string;

        const customer = await AitStripe.customers.retrieve(customerId);
        if (customer.deleted) {
          break;
        }

        const customerEmail = customer.email || '';
        await initAdmin();
        const adminDb = getFirestore();

        const userSnapshot = await adminDb
          .collection('users')
          .doc(customerEmail)
          .get();

        if (!userSnapshot.exists || !userSnapshot.data()) {
          break;
        }

        const userRef = userSnapshot.ref;

        userRef.set(
          {
            subscriptionActive: false,
          },
          { merge: true },
        );

        break;
      }
      case 'customer.deleted': {
        const deletedCustomer = event.data.object;
        const customerEmail = deletedCustomer.email || '';
        await initAdmin();
        const adminDb = getFirestore();

        const userSnapshot = await adminDb
          .collection('users')
          .doc(customerEmail)
          .get();

        if (!userSnapshot.exists || !userSnapshot.data()) {
          break;
        }

        const userRef = userSnapshot.ref;

        userRef.set(
          {
            subscriptionActive: false,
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
