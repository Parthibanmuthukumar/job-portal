import Job from "../models/Job.js";

/*
========================================
Get All Jobs (Public Listing)
========================================
*/

export const getJobs = async (req, res) => {
  try {
    // Fetch only visible jobs and populate company details (excluding passwords)
    const jobs = await Job.find({ visible: true })
      .populate("companyId", "name email image")
      .sort({ createdAt: -1 });

    res.json({ 
      success: true, 
      count: jobs.length,
      jobs 
    });

  } catch (error) {
    res.json({ 
      success: false, 
      message: "techRozgaar Data Service Error: " + error.message 
    });
  }
};

/*
========================================
Get Job Details
========================================
*/
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id)
      .populate("companyId", "name email image");

    if (!job) {
      return res.json({
        success: false,
        message: "The requested position could not be located on the techRozgaar network.",
      });
    }

    res.json({
      success: true,
      job,
    });

  } catch (error) {
    res.json({ 
      success: false, 
      message: "techRozgaar Fetch Error: " + error.message 
    });
  }
};