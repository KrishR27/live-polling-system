import { server } from './app';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5050; // Defaulting to 5050 for Mac
const MONGO_URI = process.env.MONGO_URI || '';

console.log("🚀 Initializing backend...");

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    server.listen(PORT, () => {
      console.log(`✅ Server is live on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1);
  });