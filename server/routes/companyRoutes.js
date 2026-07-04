import express from "express";
import {
  ChangeJobApplicationStatus,
  changeVisiblity,
  getCompanyData,
  getCompanyJobApplicants,
  getCompanyPostedJobs,
  loginCompany,
  postJob,
  registerCompany,
} from "../controller/comapanyController.js";

import upload from "../config/multer.js";
import { protectCompany } from "../middleware/authMiddleware.js";

const router = express.Router();

/*
=========================================================
@route   POST /api/company/register
@desc    Onboard a new techRozgaar Hiring Partner
@access  Public (Includes Logo Upload)
=========================================================
*/
router.post("/register", upload.single("image"), registerCompany);

/*
=========================================================
@route   POST /api/company/login
@desc    Enterprise Partner Authentication
@access  Public
=========================================================
*/
router.post("/login", loginCompany);

/*
=========================================================
@route   GET /api/company/profile
@desc    Retrieve verified Enterprise profile data
@access  Private (Hiring Partner)
=========================================================
*/
router.get("/profile", protectCompany, getCompanyData);
router.get("/company", protectCompany, getCompanyData); // Client alias

/*
=========================================================
@route   POST /api/company/jobs
@desc    Publish a new technical position to the network
@access  Private (Hiring Partner)
=========================================================
*/
router.post("/jobs", protectCompany, postJob);

/*
=========================================================
@route   GET /api/company/jobs
@desc    List all active/inactive postings by this partner
@access  Private (Hiring Partner)
=========================================================
*/
router.get("/jobs", protectCompany, getCompanyPostedJobs);
router.get("/list-jobs", protectCompany, getCompanyPostedJobs); // Client alias

/*
=========================================================
@route   GET /api/company/applicants
@desc    Access the talent pipeline for all company jobs
@access  Private (Hiring Partner)
=========================================================
*/
router.get("/applicants", protectCompany, getCompanyJobApplicants);

/*
=========================================================
@route   POST /api/company/application-status
@desc    Update candidate status (Shortlist / Decline)
@access  Private (Hiring Partner)
=========================================================
*/
router.post("/application-status", protectCompany, ChangeJobApplicationStatus);
router.post("/change-status", protectCompany, ChangeJobApplicationStatus); // Client alias

/*
=========================================================
@route   POST /api/company/job-visibility
@desc    Toggle role visibility on the techRozgaar board
@access  Private (Hiring Partner)
=========================================================
*/
router.post("/job-visibility", protectCompany, changeVisiblity);
router.post("/change-visibility", protectCompany, changeVisiblity); // Client alias

export default router;