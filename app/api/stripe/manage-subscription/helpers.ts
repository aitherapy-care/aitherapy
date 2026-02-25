import { NextRequest } from 'next/server';

import Stripe from 'stripe';

import AitStripe from '@lib/stripe';
import { BillingPortalDetails } from '@lib/stripe/types';

import { returnUrl } from '../checkout/config';

export const getBillingPortalSessionCreateParamsFromRequest = async (
  req: NextRequest,
): Promise<Stripe.BillingPortal.SessionCreateParams> => {
  const body: BillingPortalDetails = await req.json();
  const { email = '' } = body;

  if (!email) {
    throw new Error('Email is required');
  }

  console.log('email :>> ', email);

  const customerList = await AitStripe.customers.search({
    query: "email:\'" + email + "\'",
  });

  const customerId = customerList.data[0].id;

  console.log('customerId :>> ', customerId);

  return {
    customer: customerId,
    return_url: returnUrl,
  };
};
