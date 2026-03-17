import express from "express";
import { getJobById, getJobs } from "../controller/jobController.js";

const router = express.Router();

/*
=========================================================
@route   GET /api/jobs
@desc    Retrieve all verified technical positions from techRozgaar
@access  Public (Includes board filtering and sorting)
=========================================================
*/
router.get("/", getJobs);

/*
=========================================================
@route   GET /api/jobs/:id
@desc    Retrieve comprehensive details for a specific position
@access  Public
=========================================================
*/
router.get("/:id", getJobById);

export default router;