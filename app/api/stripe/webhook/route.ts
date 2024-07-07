import { NextRequest, NextResponse } from 'next/server';

import { doc, getDoc, setDoc } from 'firebase/firestore';

import { db } from '@lib/firebase';
import AitStripe from '@lib/stripe';

import type { CheckoutSessionMetadata } from '../types';

const environment: Environment = process.env.ENVIRONMENT as Environment;

export async function POST(req: NextRequest, res: NextResponse) {
  try {
    const headers = req.headers;
    const sig = headers.get('stripe-signature') || '';

    let event;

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
            subscriptionEndDate: new Date(
              new Date().setMonth(
                new Date().getMonth() + (plan === 'monthly' ? 1 : 12),
              ),
            ),
            subscriptionStartDate: new Date(),
            plan,
          },
          { merge: true },
        );
        break;
      }
      case 'customer.subscription.updated': {
        const updatedSubscription = event.data.object;
        console.log('updatedSubscription', updatedSubscription);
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
        const userRef = doc(db, 'users', customerEmail);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          break;
        }

        const userPlan = userSnapshot.data().plan;
        const subscriptionEndDate: Date =
          userSnapshot.data().subscriptionEndDate;

        if (userPlan !== planName) {
          await setDoc(
            userRef,
            {
              subscriptionEndDate: new Date(
                new Date().setMonth(
                  subscriptionEndDate.getMonth() +
                    (userPlan === 'monthly' ? 1 : 12),
                ),
              ),
              plan: planName,
            },
            { merge: true },
          );
        }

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
        const userRef = doc(db, 'users', customerEmail);
        await setDoc(
          userRef,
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
        const userRef = doc(db, 'users', customerEmail);

        await setDoc(
          userRef,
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
