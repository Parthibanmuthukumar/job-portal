import React, { useContext, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Applications from "./pages/Applications";
import ApplyJob from "./pages/ApplyJob";
import RecruiterLogin from "./components/RecruiterLogin";
import { AppContext } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import ManageJobs from "./pages/ManageJobs";
import ViewApplications from "./pages/ViewApplications";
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
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-[#0056b3]">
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
          border: '1px solid #f1f5f9',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)' 
        }}
      />

      <Routes>
        {/* Main Talent Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/apply-job/:id" element={<ApplyJob />} />
        <Route path="/applications" element={<Applications />} />

        {/* Enterprise / Recruiter Routes */}
        <Route path="/recruiter-login" element={<RecruiterLogin />} />
        
        <Route path="/dashboard" element={<Dashboard />}>
          {companyToken ? (
            <>
              {/* Default redirect handled in Dashboard component, but routes defined here */}
              <Route path="add-job" element={<AddJob />} />
              <Route path="manage-job" element={<ManageJobs />} />
              <Route path="view-applications" element={<ViewApplications />} />
            </>
          ) : (
            /* Fallback or Unauthorized UI could go here if needed */
            <Route path="*" element={<div className="flex items-center justify-center h-full font-bold text-gray-400">Please Sign In to Access Dashboard</div>} />
          )}
        </Route>
      </Routes>
      
      {/* Global Brand Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --brand-blue: #0056b3;
          --brand-dark: #0f172a;
        }
        .Toastify__progress-bar--success {
          background: var(--brand-blue) !important;
        }
        .Toastify__toast-icon--success svg {
          fill: var(--brand-blue) !important;
        }
        /* Custom scrollbar for techRozgaar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #0056b3;
        }
      `}} />
    </div>
  );
};

export default App;