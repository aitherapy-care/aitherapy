import { cronJobs } from 'convex/server';

import { internal } from './_generated/api';

const crons = cronJobs();

// run at 05:00 UTC every day
crons.cron('reset daily usage', '0 5 * * *', internal.stats.clearLastDayUsage);

export default crons;
