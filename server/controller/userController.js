import User from "../models/User.js";
import JobApplication from "../models/JobApplication.js";
import Job from "../models/Job.js";
import SavedJob from "../models/SavedJob.js";
import { v2 as cloudinary } from "cloudinary";

/*
  ======================================================
  @desc    Get Logged-in User Profile
  ======================================================
*/
export const getUserData = async (req, res) => {
  try {
    const userId = req.auth.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "Candidate profile not found in techRozgaar database.",
      });
    }

    res.json({
      success: true,
      user,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Profile Fetch Error: " + error.message,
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
        message: "The specified position is no longer active on the techRozgaar network.",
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
      message: "Application successfully transmitted to the hiring team via techRozgaar.",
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

    const user = await User.findById(userId);

    if (!user) {
      return res.json({
        success: false,
        message: "Candidate authentication failed.",
      });
    }

    if (resumeFile) {
      // Uploading technical resume to techRozgaar secure storage
      const uploadRes = await cloudinary.uploader.upload(resumeFile.path);

      user.resume = uploadRes.secure_url;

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
        message: "Role is already in your techRozgaar bookmarks.",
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