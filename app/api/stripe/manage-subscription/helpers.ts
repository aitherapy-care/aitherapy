import { NextRequest } from 'next/server';

import Stripe from 'stripe';

import { BillingPortalDetails } from '../../../lib/stripe/types';
import AitStripe from '@/app/lib/stripe';

const returnUrl = `${process.env.NEXT_PUBLIC_APP_URL}/home`;

const getBillingDetailsFromRequest = async (
  req: NextRequest,
): Promise<BillingPortalDetails> => {
  const body: BillingPortalDetails = await req.json();
  const { email = '' } = body;

  if (!email) {
    throw new Error('Email is required');
  }

  return {
    email,
  };
};

export const getBillingPortalSessionCreateParamsFromRequest = async (
  req: NextRequest,
): Promise<Stripe.BillingPortal.SessionCreateParams> => {
  const { email } = await getBillingDetailsFromRequest(req);

  const customerList = await AitStripe.customers.list({
    email,
  });

  const customerId = customerList.data[0]?.id;

  return {
    customer: customerId,
    return_url: returnUrl,
  };
};
