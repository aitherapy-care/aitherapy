// a model representing summarized version of user's chat history with aitherapy
import { Document, model, models, Schema } from 'mongoose';

export type UserChatSummary = {
  uid: string;
  userName: string;
  summary: string; // summary of user's previous messages
} & Document;

const SummarySchema = new Schema<UserChatSummary>({
  uid: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  summary: {
    type: String,
    required: true,
  },
});

export default models.Summary ||
  model<UserChatSummary>('Summary', SummarySchema);
