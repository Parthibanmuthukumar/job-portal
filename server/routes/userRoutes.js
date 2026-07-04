import express from "express";
import {
  applyForJob,
  getUserData,
  getUserJobApplications,
  updateUserResume,
  saveJob,
  getSavedJobs,
  removeSavedJob,
} from "../controller/userController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();

/*
=========================================================
@route   GET /api/users/profile
@desc    Retrieve authenticated techRozgaar talent profile
@access  Private (Candidate)
=========================================================
*/
router.get("/profile", requireAuth, getUserData);
router.get("/user", requireAuth, getUserData); // Client alias

/*
=========================================================
@route   POST /api/users/apply
@desc    Submit application for a specific technical role
@access  Private (Candidate)
=========================================================
*/
router.post("/apply", requireAuth, applyForJob);

/*
=========================================================
@route   GET /api/users/applications
@desc    Track all role applications in the talent pipeline
@access  Private (Candidate)
=========================================================
*/
router.get("/applications", requireAuth, getUserJobApplications);

/*
=========================================================
@route   POST /api/users/resume
@desc    Update technical credentials (PDF Resume upload)
@access  Private (Candidate)
=========================================================
*/
router.post("/resume", requireAuth, upload.single("resume"), updateUserResume);
router.post("/update-resume", requireAuth, upload.single("resume"), updateUserResume); // Client alias

/*
=========================================================
@route   POST /api/users/save-job
@desc    Add a position to the career watchlist
@access  Private (Candidate)
=========================================================
*/
router.post("/save-job", requireAuth, saveJob);
router.post("/remove-saved-job", requireAuth, removeSavedJob);

/*
=========================================================
@route   GET /api/users/saved-jobs
@desc    Retrieve all bookmarked opportunities
@access  Private (Candidate)
=========================================================
*/
router.get("/saved-jobs", requireAuth, getSavedJobs);

export default router;