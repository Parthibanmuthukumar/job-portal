# 🦁 Leo Careers — Premium Full-Stack SaaS Job Board

**Leo Careers** is a modern, enterprise-ready full-stack job board and hiring platform designed to connect top talent with fast-growing companies. Built using the MERN stack with modern glassmorphism UI, real-time analytics, secure multi-role authentication, and advanced applicant tracking workflows.

---

## 🖥️ Product Vision & Architecture

Leo Careers simplifies technical recruitment by providing distinct dashboards and workflows for Candidates, Recruiters, and Admins.

```mermaid
graph TD
    User[User / Visitor] --> Auth{Clerk Auth}
    Auth -->|Candidate| CandidatePortal[Candidate Dashboard]
    Auth -->|Recruiter| RecruiterConsole[Recruiter Console]
    Auth -->|Admin| AdminPanel[Admin Panel]
    
    CandidatePortal --> Applications[Apply & Track Jobs]
    RecruiterConsole --> JobPosting[Post & Manage Jobs]
    AdminPanel --> UserManagement[Moderate & Verify Users]
```

---

## ✨ Features

### 👨‍💻 Candidate Workspace
* **Smart Search & Filters**: Filter positions by skills, salary, location, and experience.
* **One-Click Application**: Streamlined flow to submit resumes and track applications.
* **Resume Management**: Secure PDF upload and storage integrated with Cloudinary.
* **Real-time Tracker**: Check live status updates (Applied, Shortlisted, Interview Scheduled, Rejected) of active applications.

### 🏢 Recruiter Console
* **Enterprise Dashboard**: Overview of posted jobs, applicant metrics, and conversion rates.
* **Applicant Screening Pipeline**: Evaluate profiles, view resumes, and progress candidates through stages.
* **Job Management**: Create, edit, toggle visibility, and delete technical listings.
* **Company Profile**: Customize logo, description, domain, and branding details.

### 🛡️ Admin Dashboard
* **System Metrics**: Track total applications, active postings, and user registration.
* **Platform Moderation**: Approve/decline recruiter registrations and verify company accounts.
* **Visibility Controls**: Audit active listings and enforce system compliance.

---

## ⚙️ Tech Stack & Integrations

### Frontend
- **Framework**: React (Vite-powered, SPA)
- **Styling**: Tailwind CSS
- **Transitions**: Framer Motion for micro-animations
- **Routing**: React Router DOM (v7)
- **State & API**: Axios with React Context API

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB Atlas via Mongoose ODM
- **Authentication**: Clerk Auth (JWT Middleware Integration)
- **Storage**: Cloudinary SDK (for resume uploads and profile images)
- **Monitoring**: Sentry Integration for error logging and APM

---

## 📁 Project Structure

```bash
saas/
├── client/          # Frontend React SPA
│   ├── src/
│   │   ├── components/  # Reusable UI widgets
│   │   ├── context/     # App-wide global state
│   │   ├── pages/       # Dashboard and page layouts
│   │   └── App.jsx
│   └── package.json
└── server/          # Backend REST API
    ├── config/      # Database & Cloudinary configurations
    ├── controller/  # API request handlers
    ├── middleware/  # Auth & Sentry middlewares
    ├── models/      # Mongoose schemas
    ├── routes/      # API endpoints
    └── server.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas database cluster
- Clerk Developer account
- Cloudinary Developer account

### 1. Clone the repository
```bash
git clone https://github.com/Parthibanmuthukumar/job-portal.git
cd job-portal
```

### 2. Configure Environment Variables

Create a `.env` file in the **server** directory:
```env
# Database
MONGODB_URI=your_mongodb_connection_string

# JWT Secret
JWT_SECRET=your_jwt_secret_key

# Cloudinary Setup
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

# Clerk Setup
CLERK_WEBHOOK_SECRET=your_clerk_webhook_secret
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# App Server Port
PORT=5000
```

Create a `.env` file in the **client** directory:
```env
# Clerk Setup
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# API URL
VITE_BACKEND_URL=http://localhost:5000
```

### 3. Install Dependencies
```bash
# Install frontend packages
cd client
npm install

# Install backend packages
cd ../server
npm install
```

### 4. Run Development Servers

Start the Backend Server:
```bash
cd server
npm run server
```

Start the Frontend Dev Server:
```bash
cd client
npm run dev
```

---

## 📈 Future Roadmap
- [ ] AI-Powered Resume ATS Matcher
- [ ] Direct chat and messaging between recruiters and candidates
- [ ] Advanced interview scheduling integration
- [ ] Redis caching for high-traffic job searches

---

## 👤 Author
Developed and maintained by [Parthiban Muthukumar](https://github.com/Parthibanmuthukumar). Feel free to submit an issue or open a Pull Request!
