import Company from "../models/Company.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import generateToken from "../utils/generateToken.js";
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";

/*
========================================
Register Company (Partner Onboarding)
========================================
*/
export const registerCompany = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const imageFile = req.file;

    if (!name || !email || !password || !imageFile) {
      return res.json({ success: false, message: "Required registration fields are missing." });
    }

    const exists = await Company.findOne({ email });

    if (exists) {
      return res.json({ success: false, message: "This email is already registered on LEO Careers." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Uploading company logo to Cloudinary with local fallback
    let imageUrl = "";
    const hasCloudinary = 
      process.env.CLOUDINARY_NAME && 
      process.env.CLOUDINARY_NAME !== "dummy_cloudinary_name";

    if (hasCloudinary) {
      try {
        const uploadRes = await cloudinary.uploader.upload(imageFile.path);
        imageUrl = uploadRes.secure_url;
      } catch (uploadError) {
        console.warn("Cloudinary logo upload failed, falling back to local file hosting:", uploadError.message);
        imageUrl = `${req.protocol}://${req.get("host")}/uploads/${imageFile.filename}`;
      }
    } else {
      imageUrl = `${req.protocol}://${req.get("host")}/uploads/${imageFile.filename}`;
      console.log(`[LEO Careers] Saved company logo locally at: ${imageUrl}`);
    }

    const company = await Company.create({
      name,
      email,
      password: hashedPassword,
      image: imageUrl,
    });

    res.json({
      success: true,
      message: "Welcome to LEO Careers! Your partner account is ready.",
      token: generateToken({ companyId: company._id }),
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image
      },
    });

  } catch (error) {
    res.json({ success: false, message: "LEO Careers Server Error: " + error.message });
  }
};

/*
========================================
Login Company
========================================
*/
export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });

    if (!company) {
      return res.json({
        success: false,
        message: "Invalid credentials. Please verify your email and password.",
      });
    }

    const match = await bcrypt.compare(password, company.password);

    if (!match) {
      return res.json({
        success: false,
        message: "Invalid credentials. Access denied.",
      });
    }

    res.json({
      success: true,
      message: "Access granted. Welcome back to your dashboard.",
      token: generateToken({ companyId: company._id }),
      company: {
        _id: company._id,
        name: company.name,
        email: company.email,
        image: company.image
      },
    });

  } catch (error) {
    res.json({ success: false, message: "Authentication Error: " + error.message });
  }
};

/*
========================================
Get Logged-in Company Profile
========================================
*/
export const getCompanyData = async (req, res) => {
  try {
    const company = req.company;

    res.json({
      success: true,
      company,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Unable to retrieve partner data: " + error.message,
    });
  }
};

/*
========================================
Post Job
========================================
*/
export const postJob = async (req, res) => {
  try {
    const { title, description, location, salary, level, category } = req.body;

    if (!title || !description || !location) {
      return res.json({ success: false, message: "Core job details are missing. Please complete the form." });
    }

    const job = await Job.create({
      title,
      description,
      location,
      salary,
      level,
      category,
      companyId: req.company._id,
      visible: true,
      date: Date.now(),
    });

    res.json({ 
      success: true, 
      message: "Position successfully published to the LEO Careers network.",
      job 
    });

  } catch (error) {
    res.json({ success: false, message: "Posting Error: " + error.message });
  }
};

/*
========================================
Get All Jobs Posted By Company
========================================
*/
export const getCompanyPostedJobs = async (req, res) => {
  try {
    const companyId = req.company._id;

    const jobs = await Job.find({ companyId });

    const jobsData = await Promise.all(
      jobs.map(async (job) => {
        const applicantsCount = await JobApplication.countDocuments({
          jobId: job._id,
        });

        return {
          ...job.toObject(),
          applicants: applicantsCount,
        };
      })
    );

    res.json({ success: true, jobsData });

  } catch (error) {
    res.json({ success: false, message: "Data Fetch Error: " + error.message });
  }
};

/*
========================================
Get Applicants For Company Jobs
========================================
*/
export const getCompanyJobApplicants = async (req, res) => {
  try {
    const companyId = req.company._id;

    const applications = await JobApplication.find({ companyId })
      .populate("userId", "name email image resume")
      .populate("jobId", "title location salary level");

    res.json({
      success: true,
      applications,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Pipeline Error: " + error.message,
    });
  }
};

/*
========================================
Change Job Application Status
========================================
*/
export const ChangeJobApplicationStatus = async (req, res) => {
  try {
    const { id, status } = req.body;

    await JobApplication.findByIdAndUpdate(id, { status });

    res.json({
      success: true,
      message: "Candidate status successfully updated in your LEO Careers pipeline.",
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Status Update Error: " + error.message,
    });
  }
};

/*
========================================
Toggle Job Visibility
========================================
*/
export const changeVisiblity = async (req, res) => {
  try {
    const { id } = req.body;

    const job = await Job.findById(id);

    if (!job) {
      return res.json({ success: false, message: "The specified role could not be located." });
    }

    job.visible = !job.visible;

    await job.save();

    res.json({
      success: true,
      message: `Job visibility toggled to: ${job.visible ? 'Public' : 'Private'}`,
      job,
    });

  } catch (error) {
    res.json({
      success: false,
      message: "Visibility Error: " + error.message,
    });
  }
};