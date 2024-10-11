import mongoose from 'mongoose';
declare global {
  var mongoose: any; // This must be a `var` and not a `let / const`
}

const MONGODB_SUMMARIES_URI = process.env.MONGODB_SUMMARIES_URI!;
const MONGODB_USAGES_URI = process.env.MONGODB_USAGES_URI!;

if (!MONGODB_SUMMARIES_URI || !MONGODB_USAGES_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local',
  );
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: { summaries: null, usages: null },
    promise: { summaries: null, usages: null },
  };
}

export async function usageDbConnect() {
  if (cached.conn.usages) {
    return cached.conn.usages;
  }
  if (!cached.promise.usages) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
    };
    cached.promise.usages = mongoose
      .connect(MONGODB_USAGES_URI, opts)
      .then(mongoose => {
        return mongoose;
      });
  }
  try {
    cached.conn.usages = await cached.promise.usages;
  } catch (e) {
    cached.promise.usages = null;
    throw e;
  }

  return cached.conn.usages;
}

export async function summariesDbConnect() {
  if (cached.conn.summaries) {
    return cached.conn.summaries;
  }
  if (!cached.promise.summaries) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
    };
    cached.promise.summaries = mongoose
      .connect(MONGODB_SUMMARIES_URI, opts)
      .then(mongoose => {
        return mongoose;
      });
  }
  try {
    cached.conn.summaries = await cached.promise.summaries;
  } catch (e) {
    cached.promise.summaries = null;
    throw e;
  }

  return cached.conn.summaries;
}
