import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// run at 05:00 UTC every day
crons.cron(
  'reset daily usage',
  '0 5 * * *',
  internal.stats.clearLastDayUsage,
  {},
);

crons.cron(
  'reward affiliate conversions',
  '0 6 * * *',
  internal.referrals.rewardConversions,
  {},
);

export default crons;
