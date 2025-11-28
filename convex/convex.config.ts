import agent from '@convex-dev/agent/convex.config';
import rag from '@convex-dev/rag/convex.config';
import workflow from '@convex-dev/workflow/convex.config';
import workpool from '@convex-dev/workpool/convex.config';
import { defineApp } from 'convex/server';

const app = defineApp();
app.use(agent);
app.use(workpool, { name: 'referralWorkpool' });
app.use(workflow);
app.use(rag);

export default app;
