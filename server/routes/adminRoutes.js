import express from "express";
import { adminGetAllJobs, adminDeleteJob, adminGetAllCompanies } from "../controller/adminController.js";
import { protectCompany, protectAdmin } from "../middleware/authMiddleware.js";

const adminRouter = express.Router();

// All routes here require login AND admin role
adminRouter.get("/all-jobs", protectCompany, protectAdmin, adminGetAllJobs);
adminRouter.get("/all-companies", protectCompany, protectAdmin, adminGetAllCompanies);
adminRouter.post("/delete-job", protectCompany, protectAdmin, adminDeleteJob);

export default adminRouter;