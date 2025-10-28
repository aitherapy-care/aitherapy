'use node';
import { v } from 'convex/values';
import admin from 'firebase-admin';
import { getAuth } from 'firebase-admin/auth';

import { api } from './_generated/api';
import { internalAction } from './_generated/server';

interface FirebaseAdminAppParams {
  projectId: string;
  clientEmail: string;
  storageBucket: string;
  privateKey: string;
}

function formatPrivateKey(key: string) {
  return key.replace(/\\n/g, '\n');
}

function createFirebaseAdminApp(params: FirebaseAdminAppParams) {
  const privateKey = formatPrivateKey(params.privateKey);

  if (admin.apps.length > 0) {
    return admin.app();
  }

  const cert = admin.credential.cert({
    projectId: params.projectId,
    clientEmail: params.clientEmail,
    privateKey,
  });

  return admin.initializeApp({
    credential: cert,
    projectId: params.projectId,
    storageBucket: params.storageBucket,
  });
}

async function initAdmin() {
  const params = {
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID as string,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL as string,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET as string,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY as string,
  };

  return createFirebaseAdminApp(params);
}

export const writeUserSubscribedDataToFreePremiumDays = internalAction({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    await initAdmin();
    const adminAuth = getAuth();
    const user = await adminAuth.getUser(userId);

    const isUserSubscribed = !!user?.customClaims?.isSubscriber || false;

    await ctx.runMutation(api.freePremiumDays.setUserSubscribed, {
      isSubscribed: isUserSubscribed,
      userId,
    });
  },
});
