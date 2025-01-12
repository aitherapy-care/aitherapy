import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';
import { getFirebaseAuth, getTokens } from 'next-firebase-auth-edge';

import type { Message } from 'ai';
import { signOut } from 'firebase/auth';

import { clientConfig, serverConfig } from '@lib/firebase';

import { auth } from './firebase/auth';
import { Plan } from './stripe';
import prompts from '@/systemMessages.json';

type CreateMessageProps = Pick<Message, 'role' | 'data' | 'content'>;

export const createMessage = ({
  role,
  content,
  data,
}: CreateMessageProps): Message => ({
  role,
  content,
  data,
  id: crypto.randomUUID(),
});

export const loginUserWithIdToken = async (idToken: string) => {
  if (!idToken) return;

  await fetch('/api/login', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
};

export const signoutUser = async () => {
  await signOut(auth);
  await fetch('/api/logout');
};

export const getPriceId = (plan: Plan) => {
  if (plan === 'monthly') return process.env.STRIPE_MONTHLY_PRICE_ID!;

  return process.env.STRIPE_ANNUAL_PRICE_ID!;
};

const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

export const getSystemMessages = (
  userName: string | undefined,
  history: string | null = null,
) => {
  const systemMessage = createMessage({
    role: 'system',
    content: prompts.initialPrompt,
  });

  const userNameMessage = userName
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.namePrompt, { name: userName }),
      })
    : null;

  const historyMessage = history
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.contextPrompt, { history }),
      })
    : null;

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
  });

  const initialMessages = [systemMessage];

  userNameMessage && initialMessages.push(userNameMessage);

  historyMessage && initialMessages.push(historyMessage);

  initialMessages.push(initialUserMessage);

  return initialMessages;
};

export const getPlaygroundSystemMessages = () => {
  const systemMessage = createMessage({
    role: 'system',
    content: prompts.initialPrompt,
    data: ['hidden'],
  });

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
    data: ['hidden'],
  });

  const initialMessages = [systemMessage, initialUserMessage];

  return initialMessages;
};

export const getInitialMessages = (
  userPlaygroundMessages: string[],
  aitPlaygroundMessages: string[],
) => {
  const initialMessages = [];

  const userPlaygroundChat: Message[] = [];
  const aitPlaygroundChat: Message[] = [];

  userPlaygroundMessages.forEach((content: string) =>
    userPlaygroundChat.push(createMessage({ role: 'user', content })),
  );

  aitPlaygroundMessages.forEach((content: string) =>
    aitPlaygroundChat.push(createMessage({ role: 'assistant', content })),
  );

  let i = 0;

  // add Aitherapy & user playground messages to message list
  for (; i < aitPlaygroundChat.length; i++) {
    initialMessages.push(aitPlaygroundChat[i]);
    userPlaygroundChat[i] && initialMessages.push(userPlaygroundChat[i]);
  }

  // if for some reason user has more messages than Aitherapy, add remaining user messages too
  for (; i < userPlaygroundChat.length; i++) {
    initialMessages.push(userPlaygroundChat[i]);
  }

  return initialMessages;
};

export const authorizeAccess = async (
  uid: string,
  cookies: ReadonlyRequestCookies,
) => {
  const tokens = await getTokens(cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (!tokens) {
    throw new Error('Unauthenticated');
  }

  const { getUser } = getFirebaseAuth({
    apiKey: clientConfig.apiKey,
    serviceAccount: serverConfig.serviceAccount,
  });

  const user = await getUser(tokens.decodedToken.uid);

  if (uid !== user?.uid) {
    throw new Error('Unauthorized');
  }
};

export const getCurrentDateInUTC = (): RawDateString => {
  const date = new Date(Date.now());

  const day = date.getUTCDate().toString() as DD;
  const month = `${date.getUTCMonth() + 1}` as MM;
  const year = date.getUTCFullYear().toString() as YYYY;

  return `${day}-${month}-${year}`;
};

export const checkEmbeddedBrowser = (userAgent: string) => {
  const embeddedAgents = [
    'Instagram',
    'FBAN',
    'FBAV',
    'Facebook',
    'Twitter',
    'LinkedIn',
    'Reddit',
    'WhatsApp',
    'TikTok',
    'Snapchat',
    'Pinterest',
    'ByteDance',
    'Bytespider',
    'Bytedance',
    'ByteSpider',
  ];

  return embeddedAgents.some(agent => userAgent.includes(agent));
};
