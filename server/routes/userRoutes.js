import express from "express";
import {
  applyForJob,
  getUserData,
  getUserJobApplications,
  updateUserResume,
  saveJob,
  getSavedJobs,
} from "../controller/userController.js";

import upload from "../config/multer.js";

const router = express.Router();

/*
=========================================================
@route   GET /api/users/profile
@desc    Retrieve authenticated techRozgaar talent profile
@access  Private (Candidate)
=========================================================
*/
router.get("/profile", getUserData);

/*
=========================================================
@route   POST /api/users/apply
@desc    Submit application for a specific technical role
@access  Private (Candidate)
=========================================================
*/
router.post("/apply", applyForJob);

/*
=========================================================
@route   GET /api/users/applications
@desc    Track all role applications in the talent pipeline
@access  Private (Candidate)
=========================================================
*/
router.get("/applications", getUserJobApplications);

/*
=========================================================
@route   POST /api/users/resume
@desc    Update technical credentials (PDF Resume upload)
@access  Private (Candidate)
=========================================================
*/
router.post("/resume", upload.single("resume"), updateUserResume);

/*
=========================================================
@route   POST /api/users/save-job
@desc    Add a position to the career watchlist
@access  Private (Candidate)
=========================================================
*/
router.post("/save-job", saveJob);

/*
=========================================================
@route   GET /api/users/saved-jobs
@desc    Retrieve all bookmarked opportunities
@access  Private (Candidate)
=========================================================
*/
router.get("/saved-jobs", getSavedJobs);

export default router;