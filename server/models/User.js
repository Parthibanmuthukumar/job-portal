import mongoose from "mongoose";

/*
=========================================================
@desc    techRozgaar Talent Profile (User) Schema
=========================================================
*/
const userSchema = new mongoose.Schema(
  {
    // Synchronized with Clerk Authentication ID
    _id: { 
      type: String, 
      required: [true, "Clerk Identity ID is required"] 
    }, 
    
    name: { 
      type: String, 
      required: [true, "Candidate name is required"] 
    },
    
    email: { 
      type: String, 
      required: [true, "Candidate email is required"], 
      unique: true,
      lowercase: true 
    },
    
    // Technical Assets
    resume: { 
      type: String, 
      default: "" 
    }, // URL to Cloudinary hosted PDF
    
    image: { 
      type: String 
    }, // Profile Avatar from Clerk
    
    // Future-proofing for techRozgaar (Optional fields)
    headline: {
      type: String,
      default: ""
    }, // e.g., "Full Stack Developer | AI Enthusiast"
  },
  { 
    timestamps: true // Tracks when the profile was created or updated
  }
);

// Ensuring no model overwrite issues during server reloads
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;