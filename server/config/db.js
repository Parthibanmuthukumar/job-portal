import mongoose from "mongoose";

const connectDB = async () => {
  const primaryUri = process.env.MONGODB_URI;
  const localUri = "mongodb://127.0.0.1:27017/leo_careers";

  // Listen when DB connects
  mongoose.connection.on("connected", () => {
    console.log("✅ MongoDB Connected");
  });

  try {
    console.log("Connecting to primary MongoDB (timeout 5s)...");
    await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 5000 });
  } catch (error) {
    console.log(`⚠️ Primary MongoDB Connection failed: ${error.message}`);
    console.log("Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/leo_careers)...");
    try {
      await mongoose.connect(localUri);
    } catch (localError) {
      console.log("❌ Local MongoDB Connection Error:", localError.message);
      process.exit(1);
    }
  }
};

export default connectDB;