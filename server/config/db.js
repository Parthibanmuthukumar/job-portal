import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Listen when DB connects
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB Connected");
    });

    // Connect using URI from .env
    await mongoose.connect(process.env.MONGODB_URI);

  } catch (error) {
    console.log("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;