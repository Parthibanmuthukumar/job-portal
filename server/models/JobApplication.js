import mongoose from "mongoose";

/*
=========================================================
@desc    techRozgaar Talent Pipeline (Application) Schema
=========================================================
*/
const jobApplicationSchema = new mongoose.Schema(
  {
    // Clerk User ID or Local User ID
    userId: {
      type: String,
      ref: "User",
      required: [true, "Candidate ID is required for application transmission"],
    },
    
    // Enterprise Partner ID
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: [true, "Employer ID is required for routing"],
    },
    
    // Technical Position ID
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Target Job ID is required"],
    },
    
    /* 
       Status Logic: 
       - pending: Application is in review
       - accepted: Candidate has been Shortlisted
       - rejected: Candidate application has been Declined
    */
    status: {
      type: String,
      default: "pending",
      enum: {
        values: ["pending", "accepted", "rejected"],
        message: "Status must be either pending, accepted, or rejected"
      }
    },
  },
  { timestamps: true }
);

// Prevent model overwrite during development
const JobApplication = mongoose.models.JobApplication || mongoose.model("JobApplication", jobApplicationSchema);

export default JobApplication;