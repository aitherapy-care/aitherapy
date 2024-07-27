import mailchimp from '@mailchimp/mailchimp_marketing';
import md5 from 'md5';

const mailchimpFreeAudienceId =
  process.env.MAILCHIMP_FREE_USERS_AUDIENCE_ID || '';
const mailchimpPremiumAudienceId =
  process.env.MAILCHIMP_PREMIUM_USERS_AUDIENCE_ID || '';

mailchimp.setConfig({
  apiKey: process.env.MAILCHIMP_API_KEY,
  server: 'us18',
});

const removeUserFromPremiumUserEmailAudience = (email: string) => {
  const subscriberHash = md5(email.toLowerCase());

  return mailchimp.lists.setListMember(
    mailchimpPremiumAudienceId,
    subscriberHash,
    {
      email_address: email,
      status_if_new: 'unsubscribed',
      status: 'unsubscribed',
    },
  );
};

export const setUserToFreeUserEmailAudience = async (email: string) => {
  await removeUserFromPremiumUserEmailAudience(email);

  const subscriberHash = md5(email.toLowerCase());

  return mailchimp.lists.setListMember(
    mailchimpFreeAudienceId,
    subscriberHash,
    {
      email_address: email,
      status_if_new: 'subscribed',
      status: 'subscribed',
    },
  );
};
