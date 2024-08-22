import { createMessage } from '@axflow/models/shared';
import { signOut } from 'firebase/auth';

import prompts from '../systemMessages.json';
import { auth } from './firebase/auth';
import { Plan } from './stripe';

const environment = process.env.ENVIRONMENT as Environment;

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
  if (environment === 'staging' || environment === 'development') {
    return plan === 'monthly'
      ? process.env.STRIPE_TEST_MONTHLY_PRICE_ID!
      : process.env.STRIPE_TEST_ANNUAL_PRICE_ID!;
  }

  return plan === 'monthly'
    ? process.env.STRIPE_MONTHLY_PRICE_ID!
    : process.env.STRIPE_ANNUAL_PRICE_ID!;
};

const addValuesToJSONString = (
  jsonString: string,
  valueObj: Record<string, string>,
) => {
  const matchingString = /{{\s?([^{}\s]*)\s?}}/g;

  return jsonString.replace(matchingString, (_substring, key) => valueObj[key]);
};

export const getInitialMessages = (
  userName: string | undefined,
  history: string | null = null,
) => {
  const systemMessage = createMessage({
    role: 'system',
    content: addValuesToJSONString(prompts.initialPrompt, { history: history || "" }),
    data: ["hidden"]
  });

  const userNameMessage = userName
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.namePrompt, { name: userName }),
        data: ["hidden"]
      })
    : null;

  const historyMessage = history
    ? createMessage({
        role: 'system',
        content: addValuesToJSONString(prompts.contextPrompt, { history }),
        data: ["hidden"]
      })
    : null;

  const initialUserMessage = createMessage({
    role: 'system',
    content: prompts.greetingPrompt,
    data: ["hidden"]
  });

  const initialMessages = [systemMessage];

  userNameMessage && initialMessages.push(userNameMessage);

  historyMessage && initialMessages.push(historyMessage);

  initialMessages.push(initialUserMessage);

  return initialMessages;
};
