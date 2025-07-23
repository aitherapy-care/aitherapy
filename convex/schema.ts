import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  conversations: defineTable({
    name: v.optional(v.string()), // Optional name for group chats
    type: v.union(v.literal("single"), v.literal("couples")), // may add more types in the future
    createdAt: v.number(), // Unix timestamp
    lastMessageAt: v.optional(v.number()), // For sorting by activity
  })
    .index("by_type", ["type"])
    .index("by_last_message", ["lastMessageAt"])
    .index("by_created", ["createdAt"]),

  messages: defineTable({
    conversationId: v.id("conversations"),
    senderId: v.id("users"),
    content: v.string(),
    type: v.union(
      v.literal("text"), 
      v.literal("image"), 
      v.literal("file"), 
      v.literal("system")
    ),
    sentAt: v.number(), // Unix timestamp
    editedAt: v.optional(v.number()),
    metadata: v.optional(v.object({
      // For replies
      replyTo: v.optional(v.id("messages")),
      // For file attachments
      attachments: v.optional(v.array(v.object({
        id: v.string(),
        name: v.string(),
        size: v.number(),
        type: v.string(),
        url: v.string(),
      }))),
      // For mentions
      mentions: v.optional(v.array(v.id("users"))),
      // For reactions
      reactions: v.optional(v.array(v.object({
        emoji: v.string(),
        userId: v.id("users"),
        timestamp: v.number(),
      }))),
    })),
  })
    .index("by_conversation_time", ["conversationId", "sentAt"])
    .index("by_sender", ["senderId"])
    .index("by_conversation", ["conversationId"]),

  // Conversation participants/membership
  conversationMembers: defineTable({
    conversationId: v.id("conversations"),
    userId: v.id("users"),
    joinedAt: v.number(),
    leftAt: v.optional(v.number()),
    role: v.union(v.literal("admin"), v.literal("member")),
    lastReadMessageId: v.optional(v.id("messages")),
    metadata: v.optional(v.object({
      nickname: v.optional(v.string()),
      permissions: v.optional(v.object({
        canInvite: v.optional(v.boolean()),
        canRemove: v.optional(v.boolean()),
      })),
    })),
  })
    .index("by_conversation", ["conversationId"])
    .index("by_user", ["userId"])
    .index("by_user_active", ["userId", "leftAt"])
    .index("by_conversation_active", ["conversationId", "leftAt"]),

  // Users table (assuming you have one)
  users: defineTable({
    email: v.string(),
    name: v.string(),
    avatar: v.optional(v.string()),
    isOnline: v.optional(v.boolean()),
    lastSeenAt: v.optional(v.number()),
  })
    .index("by_email", ["email"]),

  // Optional: Message read receipts (for individual tracking)
  messageReads: defineTable({
    messageId: v.id("messages"),
    userId: v.id("users"),
    readAt: v.number(),
  })
    .index("by_message", ["messageId"])
    .index("by_user", ["userId"])
    .index("by_message_user", ["messageId", "userId"]),
});

// Example queries you'd write in convex/functions:

/*
// Get messages for a conversation with pagination
export const getMessages = query({
  args: { 
    conversationId: v.id("conversations"),
    paginationOpts: paginationOptsValidator 
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_conversation_time", (q) =>
        q.eq("conversationId", args.conversationId)
      )
      .order("desc")
      .paginate(args.paginationOpts);
  },
});

// Get user's active conversations
export const getUserConversations = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const memberships = await ctx.db
      .query("conversationMembers")
      .withIndex("by_user_active", (q) =>
        q.eq("userId", args.userId).eq("leftAt", undefined)
      )
      .collect();

    const conversations = await Promise.all(
      memberships.map(async (member) => {
        const conversation = await ctx.db.get(member.conversationId);
        return conversation;
      })
    );

    return conversations.filter(Boolean).sort((a, b) => 
      (b.lastMessageAt || 0) - (a.lastMessageAt || 0)
    );
  },
});

// Send a message (mutation)
export const sendMessage = mutation({
  args: {
    conversationId: v.id("conversations"),
    senderId: v.id("users"),
    content: v.string(),
    type: v.optional(v.union(v.literal("text"), v.literal("image"), v.literal("file"))),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const messageId = await ctx.db.insert("messages", {
      conversationId: args.conversationId,
      senderId: args.senderId,
      content: args.content,
      type: args.type || "text",
      sentAt: Date.now(),
      metadata: args.metadata,
    });

    // Update conversation's lastMessageAt
    await ctx.db.patch(args.conversationId, {
      lastMessageAt: Date.now(),
    });

    return messageId;
  },
});
*/