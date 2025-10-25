// import { v } from 'convex/values';

// import { api, internal } from './_generated/api';
// import { mutation } from './_generated/server';

// Batch insert function
// export const batchInsertSummaries = mutation({
//   args: {
//     summaries: v.array(
//       v.object({
//         summary: v.string(),
//         userId: v.string(),
//         createdAt: v.number(),
//         updatedAt: v.number(),
//       }),
//     ),
//   },
//   handler: async (ctx, args) => {
//     const results = [];

//     for (const summaryDoc of args.summaries) {
//       const prevSummary = await ctx.runQuery(internal.summary.getSummary, {
//         userId: summaryDoc.userId,
//       });

//       if (prevSummary) {
//         continue;
//       }

//       // Transform MongoDB _id if needed
//       const summaryId = await ctx.db.insert('summaries', {
//         summary: summaryDoc.summary,
//         userId: summaryDoc.userId,
//         createdAt: summaryDoc.createdAt,
//         updatedAt: summaryDoc.updatedAt,
//       });
//       results.push(summaryId);
//     }

//     return results;
//   },
// });

// export const batchInsertStats = mutation({
//   args: {
//     stats: v.array(
//       v.object({
//         lastDayMessages: v.number(),
//         lastUsed: v.number(),
//         totalMessages: v.number(),
//         userId: v.string(),
//       }),
//     ),
//   },
//   handler: async (ctx, args) => {
//     const results = [];

//     for (const statsDoc of args.stats) {
//       const prevStats = await ctx.runQuery(api.stats.queryUserStats, {
//         userId: statsDoc.userId,
//       });

//       if (prevStats) {
//         continue;
//       }
//       // Transform MongoDB _id if needed
//       const statsId = await ctx.db.insert('stats', {
//         lastDayMessages: statsDoc.lastDayMessages,
//         lastUsed: statsDoc.lastUsed,
//         totalMessages: statsDoc.totalMessages,
//         userId: statsDoc.userId,
//       });
//       results.push(statsId);
//     }

//     return results;
//   },
// });
