const formatPrivateKey = (key: string | undefined) => {
  if (!key) return '';
  return key
    .replace(/^['"]|['"]$/g, '')
    .replace(/\\n/g, '\n')
    .trim();
};

  const key = formatPrivateKey(process.env.FIREBASE_ADMIN_PRIVATE_KEY);

console.log('Has BEGIN:', key.includes('BEGIN PRIVATE KEY'));
console.log('Has END:', key.includes('END PRIVATE KEY'));
console.log('Length:', key.length);
console.log('First line:', key.split('\n')[0]);
console.log('Last line:', key.split('\n').slice(-1)[0]);

export const serverConfig = {
  cookieName: process.env.AUTH_COOKIE_NAME!,
  cookieSignatureKeys: [
    process.env.AUTH_COOKIE_SIGNATURE_KEY_CURRENT!,
    process.env.AUTH_COOKIE_SIGNATURE_KEY_PREVIOUS!,
  ],
  cookieSerializeOptions: {
    path: '/',
    httpOnly: true,
    secure: process.env.USE_SECURE_COOKIES === 'true',
    sameSite: 'lax' as const,
    maxAge: 12 * 60 * 60 * 24, // 12 days
  },
  serviceAccount: {
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL!,
    privateKey: formatPrivateKey(process.env.FIREBASE_ADMIN_PRIVATE_KEY),
  },
};

console.log(
  'Key length:',
  formatPrivateKey(process.env.FIREBASE_ADMIN_PRIVATE_KEY).length,
);
console.log(
  'Key starts with:',
  formatPrivateKey(process.env.FIREBASE_ADMIN_PRIVATE_KEY).slice(0, 30),
);

export const clientConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
};
