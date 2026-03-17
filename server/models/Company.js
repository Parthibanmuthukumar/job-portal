import mongoose from "mongoose";

/*
=========================================================
@desc    techRozgaar Enterprise Partner & Admin Schema
=========================================================
*/
const companySchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: [true, "Company legal name is required"] 
    },
    email: { 
      type: String, 
      required: [true, "Business email is required"], 
      unique: true,
      lowercase: true 
    },
    image: { 
      type: String, 
      required: [true, "Company brand logo is required"] 
    },
    password: { 
      type: String, 
      required: [true, "Security password is required"] 
    },
    
    // Role-Based Access Control (RBAC)
    // recruiter: Can manage only their own jobs
    // admin: Can manage all jobs and companies across techRozgaar
    role: {
      type: String,
      enum: ["recruiter", "admin"],
      default: "recruiter"
    },
    
    // New Professional Fields for techRozgaar branding
    description: { 
      type: String, 
      default: "An industry pioneer committed to driving digital transformation and technical excellence." 
    },
    location: { 
      type: String, 
      default: "India / Remote" 
    },
    website: { 
      type: String, 
      default: "" 
    },
    
    isVerified: { 
      type: Boolean, 
      default: false 
    },
  },
  { timestamps: true }
);

// Prevent model overwrite in development
const Company = mongoose.models.Company || mongoose.model("Company", companySchema);

export default Company;