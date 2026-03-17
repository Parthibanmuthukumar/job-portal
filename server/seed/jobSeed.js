import mongoose from "mongoose";
import Job from "../models/Job.js";
import dotenv from "dotenv";

dotenv.config();
const jobs = [
  {
    title: "Software Development Engineer I",
    company: "Amazon",
    location: "Bangalore",
    salary: "18-24 LPA",
    description: "Build scalable distributed systems and customer focused products.",
    skills: ["Java", "DSA", "System Design"]
  },
  {
    title: "Frontend Engineer",
    company: "Google",
    location: "Hyderabad",
    salary: "20-28 LPA",
    description: "Develop high performance UI using modern web technologies.",
    skills: ["React", "TypeScript", "Performance Optimization"]
  },
  {
    title: "Backend Developer",
    company: "Microsoft",
    location: "Noida",
    salary: "17-25 LPA",
    description: "Design cloud native services and scalable APIs.",
    skills: ["Node.js", "Azure", "Microservices"]
  },
  {
    title: "Full Stack Engineer",
    company: "Meta",
    location: "Remote",
    salary: "22-30 LPA",
    description: "Work on social scale products with real-time features.",
    skills: ["React", "GraphQL", "Distributed Systems"]
  },
  {
    title: "Software Engineer",
    company: "Netflix",
    location: "Remote",
    salary: "30+ LPA",
    description: "Build streaming platform features and optimize performance.",
    skills: ["Java", "Spring Boot", "Cloud"]
  },
  {
    title: "SDE Backend",
    company: "Flipkart",
    location: "Bangalore",
    salary: "16-22 LPA",
    description: "Work on large scale e-commerce backend services.",
    skills: ["Java", "Kafka", "MongoDB"]
  },
  {
    title: "Product Engineer",
    company: "Razorpay",
    location: "Bangalore",
    salary: "14-20 LPA",
    description: "Develop fintech APIs and payment workflows.",
    skills: ["Node.js", "Payments", "Security"]
  },
  {
    title: "Software Engineer",
    company: "Swiggy",
    location: "Bangalore",
    salary: "12-18 LPA",
    description: "Build logistics and delivery platform features.",
    skills: ["Go", "Microservices", "Redis"]
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Job.deleteMany();
    await Job.insertMany(jobs);
    console.log("Jobs Seeded Successfully");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seed();