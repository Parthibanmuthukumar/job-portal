import mongoose from "mongoose";

/*
=========================================================
@desc    techRozgaar Technical Position (Job) Schema
=========================================================
*/
const jobSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, "Position title is required"] 
    },
    description: { 
      type: String, 
      required: [true, "Technical description is required"] 
    },
    location: { 
      type: String, 
      required: [true, "Location or Remote preference is required"] 
    },
    category: { 
      type: String, 
      required: [true, "Job category is required"] 
    }, // e.g., Programming, UI/UX, Data Science
    level: { 
      type: String, 
      required: [true, "Experience level is required"] 
    }, // e.g., Beginner, Intermediate, Senior
    salary: { 
      type: Number, 
      required: [true, "Annual compensation is required"] 
    },
    
    // techRozgaar specific technical fields
    skills: {
      type: [String],
      default: []
    }, // e.g., ["React", "Node.js", "MongoDB"]
    
    jobType: {
      type: String,
      default: "Full-time"
    }, // e.g., Full-time, Contract, Internship

    visible: { 
      type: Boolean, 
      default: true 
    },
    
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent model overwrite during hot reloads
const Job = mongoose.models.Job || mongoose.model("Job", jobSchema);

export default Job;