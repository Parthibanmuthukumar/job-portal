import mongoose from "mongoose";

/*
=========================================================
@desc    techRozgaar Career Watchlist (Saved Jobs) Schema
=========================================================
*/
const savedJobSchema = new mongoose.Schema(
  {
    // String type to maintain compatibility with Clerk Authentication
    userId: {
      type: String,
      ref: "User",
      required: [true, "User association is required to save an opportunity"],
    },
    
    // Reference to the technical position
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "A valid Job ID is required for the watchlist"],
    },
  },
  { 
    timestamps: true // Useful for sorting "Recently Saved" jobs
  }
);

// Ensuring the unique combination of User and Job to prevent duplicate saves at the DB level
savedJobSchema.index({ userId: 1, jobId: 1 }, { unique: true });

const SavedJob = mongoose.models.SavedJob || mongoose.model("SavedJob", savedJobSchema);

export default SavedJob;