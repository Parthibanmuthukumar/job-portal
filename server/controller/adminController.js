import Job from "../models/Job.js";
import Company from "../models/Company.js";

// Get all jobs from all companies
export const adminGetAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find({}).populate('companyId', 'name email image');
        res.json({ success: true, jobs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Admin can delete any job
export const adminDeleteJob = async (req, res) => {
    try {
        const { id } = req.body;
        await Job.findByIdAndDelete(id);
        res.json({ success: true, message: "Position removed by techRozgaar Admin." });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Admin can see all registered companies
export const adminGetAllCompanies = async (req, res) => {
    try {
        const companies = await Company.find({ role: 'recruiter' }).select('-password');
        res.json({ success: true, companies });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};