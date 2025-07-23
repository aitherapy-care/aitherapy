const convexAuth = {
  providers: [
    {
      domain: `https://securetoken.google.com/${process.env.FIREBASE_PROJECT_ID}`,
      applicationID: process.env.FIREBASE_PROJECT_ID,
    },
  ],
};

export default convexAuth;
