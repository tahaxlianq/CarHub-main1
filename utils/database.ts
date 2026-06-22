import mongoose from 'mongoose';

let isConnected = false;

export const connectToDB = async () => {
  mongoose.set('strictQuery', true);

  if (isConnected) {
    console.log('MongoDB is already connected');
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://mongo:27017/carhub_db', {
      dbName: "carhub_db",
    });

    isConnected = true;
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.log('MongoDB connection error: ', error);
  }
}