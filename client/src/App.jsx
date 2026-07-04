import React, { useContext, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Applications from "./pages/Applications";
import ApplyJob from "./pages/ApplyJob";
import Jobs from "./pages/Jobs";
import RecruiterLogin from "./components/RecruiterLogin";
import { AppContext } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import ManageJobs from "./pages/ManageJobs";
import ViewApplications from "./pages/ViewApplications";
import AdminAllJobs from "./pages/AdminAllJobs";
import ManagePartners from "./pages/ManagePartners";
import AIResumeMatcher from "./pages/AIResumeMatcher";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import "quill/dist/quill.snow.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const { showRecruiterLogin, companyToken } = useContext(AppContext);
  const { pathname } = useLocation();

  // Automatically scroll to top on every route change for a smoother techRozgaar experience
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-[#d4af37]/30 selection:text-[#d4af37]">
      {/* Recruiter Authentication Overlay */}
      {showRecruiterLogin && <RecruiterLogin />}

      {/* Rebranded Toast Notifications */}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{ 
          borderRadius: '16px', 
          border: '1px solid #e2e8f0',
          background: 'rgba(255, 255, 255, 0.95)',
          color: '#0f172a',
          boxShadow: '0 10px 30px -10px rgba(10, 102, 194, 0.12)' 
        }}
      />

      <Routes>
        {/* Main Talent Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/ai-matcher" element={<AIResumeMatcher />} />

        {/* Enterprise / Recruiter Routes */}
        <Route path="/recruiter-login" element={<RecruiterLogin />} />
        
        <Route path="/dashboard" element={<Dashboard />}>
          {companyToken ? (
            <>
              {/* Default redirect handled in Dashboard component, but routes defined here */}
              <Route path="add-job" element={<AddJob />} />
              <Route path="manage-job" element={<ManageJobs />} />
              <Route path="view-applications" element={<ViewApplications />} />
              <Route path="all-listings" element={<AdminAllJobs />} />
              <Route path="manage-partners" element={<ManagePartners />} />
              <Route path="analytics" element={<AnalyticsDashboard />} />
            </>
          ) : (
            /* Fallback or Unauthorized UI could go here if needed */
            <Route path="*" element={<div className="flex items-center justify-center h-full font-bold text-gray-500">Please Sign In to Access Dashboard</div>} />
          )}
        </Route>
      </Routes>
      
      {/* Global Brand Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --brand-blue: #0a66c2;
          --brand-dark: #f8fafc;
        }
        .Toastify__progress-bar--success {
          background: var(--brand-blue) !important;
        }
        .Toastify__toast-icon--success svg {
          fill: var(--brand-blue) !important;
        }
        /* Custom scrollbar for LEO Careers */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(10, 102, 194, 0.2);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #0a66c2;
        }
      `}} />
    </div>
  );
};

export default App;