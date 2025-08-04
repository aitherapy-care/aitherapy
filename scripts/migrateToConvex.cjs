const { ConvexClient } = require('convex/browser');
const fs = require('fs');

async function migrateData() {
  // Initialize Convex client
  const client = new ConvexClient('https://canny-ibex-158.convex.cloud');

  // Read MongoDB export
  const summariesData = JSON.parse(fs.readFileSync('./summaries.json', 'utf8'));
  const statsData = JSON.parse(fs.readFileSync('./usages.json', 'utf8'));

  // Transform data
  const convexSummaries = summariesData.map(summary => ({
    summary: summary.summary,
    userId: summary.uid,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }));

  const convexStats = statsData.map(stats => {
    const [day, month, year] = stats.lastUsed.split('-');
    const date = new Date(
      Date.UTC(parseInt(year), parseInt(month) - 1, parseInt(day)),
    );
    const lastUsed = date.getTime();
    return {
      lastDayMessages: stats.lastDayMessages,
      lastUsed,
      totalMessages: stats.totalMessages,
      userId: stats.uid,
    };
  });

  // Batch insert (Convex has limits, so batch in chunks)
  const BATCH_SIZE = 100;

  for (let i = 0; i < convexSummaries.length; i += BATCH_SIZE) {
    const batch = convexSummaries.slice(i, i + BATCH_SIZE);

    try {
      await client.mutation('migrate:batchInsertSummaries', {
        summaries: batch,
      });
      console.log(
        `Migrated ${i + batch.length} of ${convexSummaries.length} users`,
      );
    } catch (error) {
      console.error(`Error migrating batch starting at ${i}:`, error);
    }
  }

  for (let i = 0; i < convexStats.length; i += BATCH_SIZE) {
    const batch = convexStats.slice(i, i + BATCH_SIZE);

    try {
      await client.mutation('migrate:batchInsertStats', { stats: batch });
      console.log(
        `Migrated ${i + batch.length} of ${convexStats.length} users`,
      );
    } catch (error) {
      console.error(`Error migrating batch starting at ${i}:`, error);
    }
  }

  console.log('Migration complete!');
}

migrateData().catch(console.error);
