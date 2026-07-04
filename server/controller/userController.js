import User from "../models/User.js";
import JobApplication from "../models/JobApplication.js";
import Job from "../models/Job.js";
import SavedJob from "../models/SavedJob.js";
import { v2 as cloudinary } from "cloudinary";
import { clerkClient } from "@clerk/express";

/*
  ======================================================
  @desc    Get Logged-in User Profile
  ======================================================
*/
export const getUserData = async (req, res) => {
  try {
    console.log("[LEO Careers Debug] Incoming getUserData Request Headers:", req.headers);
    console.log("[LEO Careers Debug] req.auth:", req.auth);
    const userId = req.auth?.userId;
    console.log("[LEO Careers Debug] userId:", userId);

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Candidate authentication required. Please sign in.",
      });
    }

    let user = await User.findById(userId);

    // Automatically sync and create user record from Clerk if missing in MongoDB (e.g. localhost webhook limitation)
    if (!user) {
      console.log(`[LEO Careers] Syncing missing user ${userId} from Clerk...`);
      let email = "";
      let name = "LEO Careers User";
      let image = "";

      try {
        const clerkUser = await clerkClient.users.getUser(userId);
        email = clerkUser.emailAddresses[0]?.emailAddress || "";
        name = `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || "LEO Careers User";
        image = clerkUser.imageUrl || "";
      } catch (clerkError) {
        console.warn(`[LEO Careers] Clerk API sync failed: ${clerkError.message}. Checking token claims fallback.`);
        if (req.auth && req.auth.claims) {
          email = req.auth.claims.email || req.auth.claims.primary_email_address || "";
          name = req.auth.claims.name || `${req.auth.claims.first_name || ""} ${req.auth.claims.last_name || ""}`.trim() || "LEO Careers User";
          image = req.auth.claims.picture || req.auth.claims.image_url || "";
        }
      }

      user = await User.create({
        _id: userId,
        email,
        name,
        image,
        resume: ""
      });
      console.log(`[LEO Careers] Automatically synced user record for: ${name}`);
    }

    res.json({
      success: true,
      user,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Profile Fetch & Sync Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Apply For Job
  ======================================================
*/
export const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.body;
    const userId = req.auth.userId;

    // Check job exists
    const job = await Job.findById(jobId);

    if (!job) {
      return res.json({
        success: false,
        message: "The specified position is no longer active on the LEO Careers network.",
      });
    }

    // Prevent duplicate apply
    const alreadyApplied = await JobApplication.findOne({
      userId,
      jobId,
    });

    if (alreadyApplied) {
      return res.json({
        success: false,
        message: "Our records show you have already submitted an application for this role.",
      });
    }

    await JobApplication.create({
      companyId: job.companyId,
      userId,
      jobId,
      date: Date.now(),
    });

    res.json({
      success: true,
      message: "Application successfully transmitted to the hiring team via LEO Careers.",
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Application Transmission Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Get All Applied Jobs
  ======================================================
*/
export const getUserJobApplications = async (req, res) => {
  try {
    const userId = req.auth.userId;

    const applications = await JobApplication.find({ userId })
      .populate("companyId", "name email image")
      .populate("jobId", "title description location level salary")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      applications,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Pipeline Fetch Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Upload / Update Resume
  ======================================================
*/
export const updateUserResume = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const resumeFile = req.file;

    console.log(`[LEO Careers Upload] User: ${userId}, File:`, resumeFile);

    const user = await User.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "Candidate authentication failed.",
      });
    }

    if (resumeFile) {
      let resumeUrl = "";
      
      const hasCloudinary = 
        process.env.CLOUDINARY_NAME && 
        process.env.CLOUDINARY_NAME !== "dummy_cloudinary_name";

      if (hasCloudinary) {
        try {
          // Uploading technical resume to LEO Careers secure storage (Cloudinary)
          const uploadRes = await cloudinary.uploader.upload(resumeFile.path);
          resumeUrl = uploadRes.secure_url;
        } catch (uploadError) {
          console.warn("Cloudinary upload failed, falling back to local file hosting:", uploadError.message);
          resumeUrl = `${req.protocol}://${req.get("host")}/uploads/${resumeFile.filename}`;
        }
      } else {
        // Fallback to serving the file locally
        resumeUrl = `${req.protocol}://${req.get("host")}/uploads/${resumeFile.filename}`;
        console.log(`[LEO Careers] Saved resume locally at: ${resumeUrl}`);
      }

      user.resume = resumeUrl;
      await user.save();
    }

    res.json({
      success: true,
      message: "Technical profile updated: New resume successfully synced.",
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Resume Sync Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Save Job (Bookmark Feature)
  ======================================================
*/
export const saveJob = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const { jobId } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.json({
        success: false,
        message: "Position not found.",
      });
    }

    const alreadySaved = await SavedJob.findOne({
      userId,
      jobId,
    });

    if (alreadySaved) {
      return res.json({
        success: false,
        message: "Role is already in your LEO Careers bookmarks.",
      });
    }

    await SavedJob.create({
      userId,
      jobId,
    });

    res.json({
      success: true,
      message: "Role successfully added to your bookmarks.",
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Bookmark Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Get All Saved Jobs
  ======================================================
*/
export const getSavedJobs = async (req, res) => {
  try {
    const userId = req.auth.userId;

    const savedJobs = await SavedJob.find({ userId })
      .populate("jobId")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      savedJobs,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Fetch Error: " + error.message,
    });
  }
};

/*
  ======================================================
  @desc    Remove Bookmarked Opportunity
  ======================================================
*/
export const removeSavedJob = async (req, res) => {
  try {
    const userId = req.auth.userId;
    const { jobId } = req.body;

    const result = await SavedJob.findOneAndDelete({ userId, jobId });

    if (!result) {
      return res.json({
        success: false,
        message: "Bookmark not found.",
      });
    }

    res.json({
      success: true,
      message: "Role removed from your bookmarks.",
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Bookmark Removal Error: " + error.message,
    });
  }
};