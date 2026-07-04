import mongoose from "mongoose";
import Job from "../models/Job.js";
import Company from "../models/Company.js";
import dotenv from "dotenv";

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing data
    await Job.deleteMany();
    await Company.deleteMany();

    // Create a dummy Company
    const dummyCompany = await Company.create({
      name: "Google",
      email: "recruiter@google.com",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      password: "$2b$10$dummyHashSecurityPasswordtechRozgaarForTestingOnly12345",
      role: "recruiter",
      description: "An industry pioneer committed to driving digital transformation and technical excellence.",
      location: "Bangalore",
      website: "https://google.com",
      isVerified: true
    });

    const jobs = [
      {
        title: "Software Development Engineer I",
        description: "Build scalable distributed systems and customer focused products at Amazon.",
        location: "Bangalore",
        category: "Software Development",
        level: "Beginner level",
        salary: 2400000,
        skills: ["Java", "DSA", "System Design"],
        companyId: dummyCompany._id
      },
      {
        title: "Frontend Engineer",
        description: "Develop high performance UI using modern web technologies at Google.",
        location: "Hyderabad",
        category: "Software Development",
        level: "Intermediate level",
        salary: 2800000,
        skills: ["React", "TypeScript", "Performance Optimization"],
        companyId: dummyCompany._id
      },
      {
        title: "Backend Developer",
        description: "Design cloud native services and scalable APIs at Microsoft.",
        location: "Bangalore",
        category: "Software Development",
        level: "Intermediate level",
        salary: 2500000,
        skills: ["Node.js", "Azure", "Microservices"],
        companyId: dummyCompany._id
      },
      {
        title: "Full Stack Engineer",
        description: "Work on social scale products with real-time features at Meta.",
        location: "Remote",
        category: "Software Development",
        level: "Senior level",
        salary: 3000000,
        skills: ["React", "GraphQL", "Distributed Systems"],
        companyId: dummyCompany._id
      },
      {
        title: "Cloud Infrastructure Architect",
        description: "Build streaming platform features and optimize cloud infrastructure performance at Netflix.",
        location: "Remote",
        category: "Cloud Computing",
        level: "Senior level",
        salary: 3500000,
        skills: ["Java", "AWS", "Docker", "Kubernetes"],
        companyId: dummyCompany._id
      }
    ];

    await Job.insertMany(jobs);
    console.log("✅ Jobs and Company Seeded Successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Seed Error:", err);
    process.exit(1);
  }
};

seed();