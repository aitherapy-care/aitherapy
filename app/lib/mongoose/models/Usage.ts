// a model representing the usage(number of messages sent) by a single user
import { Document, model, models, Schema } from 'mongoose';

export type UserChatUsage = {
  uid: string;
  userName: string;
  lastUsed: RawDateString;
  totalMessages: number;
  lastDayMessages: number;
} & Document;

const UsageSchema = new Schema<UserChatUsage>({
  uid: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  lastUsed: {
    type: String,
    required: true,
  },
  totalMessages: {
    type: Number,
    required: true,
  },
  lastDayMessages: {
    type: Number,
    required: true,
  },
});

export default models.Usage || model<UserChatUsage>('Usage', UsageSchema);
