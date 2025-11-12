import { AuthConfig } from 'convex/server';

const convexAuth = {
  providers: [
    {
      domain: `https://securetoken.google.com/${process.env.FIREBASE_PROJECT_ID}`,
      applicationID: process.env.FIREBASE_PROJECT_ID!,
    },
  ],
} satisfies AuthConfig;

export default convexAuth;
