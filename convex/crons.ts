import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// run at 05:00 UTC every day
crons.cron('reset daily usage', '0 5 * * *', internal.stats.clearLastDayUsage);
// run at every hour
// crons.cron('expire free premium days', '0 * * * *', internal.freePremiumDays.expireFreePremiumDays);
crons.cron('expire free premium days', '*/2 * * * *', internal.freePremiumDays.expireFreePremiumDays);

export default crons;
