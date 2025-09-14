import mongoose from 'mongoose';

export async function connectToDatabase(): Promise<void> {
  const mongoUri: string | undefined = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not set');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUri, {
    dbName: process.env.MONGODB_DB || undefined,
  });
  console.log('Connected to MongoDB');
}

