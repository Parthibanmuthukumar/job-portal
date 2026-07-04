import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth, useUser } from "@clerk/clerk-react";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const {user} = useUser()
    const {getToken} = useAuth()

    const [searchFilter, setSearchFilter] = useState({
        title: '',
        location: ''
    });

    const [isSearched, setIsSearched] = useState(false); // Changed setter to camelCase

    const [jobs , setJobs] = useState([]);

    const [showRecruiterLogin,setShowRecruiterLogin] = useState(false);
    
    const [companyToken, setCompanyToken] = useState(null)
    const [companyData, setCompanyData] = useState(null)

    const [userData,setUserData] = useState(null)
    const [userApplications,setUserApplications] = useState(null)
    const [savedJobs, setSavedJobs] = useState([])

    // Function to Fetch Jobs data
    const fetchJobs = async () => {
      try {
        
        const {data} = await axios.get(backendUrl + '/api/jobs')

        if(data.success){
          setJobs(data.jobs)
          console.log(data.jobs);
        }
        else{
          toast.error(data.message)
        }
        
      } catch (error) {
        toast.error(error.message)
      }  
      
    }

    // Function to fetch Compnay Data
    // Function to fetch Compnay Data
const fetchCompanyData = async () => {
    try {
        const response = await axios.get(backendUrl + '/api/company/company',{headers: {token: companyToken}});
        const data = response.data;
        console.log(data);

        if(data.success){
            setCompanyData(data.company);
        }
        else{
            toast.error(data.message);
            setCompanyToken(null);
            setCompanyData(null);
            localStorage.removeItem('companyToken');
            localStorage.removeItem('companyData');
        }

    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        if (error.response?.status === 401 || error.response?.status === 403) {
            setCompanyToken(null);
            setCompanyData(null);
            localStorage.removeItem('companyToken');
            localStorage.removeItem('companyData');
        }
    }
}

// Function to fetch User Data
const fetchUserData = async () => {
  try {
    
    const token = await getToken();

    const {data} = await axios.get(backendUrl+"/api/users/user",
      {headers: {Authorization: `Bearer ${token}`}})
    
      if(data.success){
        setUserData(data.user);
      }else{
        toast.error(data.message)
      }
  } catch (error) {
    toast.error(error.message)
  }
}

// Function to fetch User's  Applied data
  const fetchUserApplications = async () =>{
    try {
      
      const token = await getToken()

      const {data} = await axios.get(backendUrl+"/api/users/applications",
        {headers: {Authorization: `Bearer ${token}`}}
      )

      if(data.success){
        setUserApplications(data.applications)
      }
      else{
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

// Function to fetch Saved Jobs
const fetchSavedJobs = async () => {
    try {
        const token = await getToken();
        if (!token) return;

        const { data } = await axios.get(backendUrl + "/api/users/saved-jobs", {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (data.success) {
            setSavedJobs(data.savedJobs);
        } else {
            toast.error(data.message);
        }
    } catch (error) {
        console.error("Failed to load bookmarks:", error.message);
    }
};

// Function to Save a Job
const saveJob = async (jobId) => {
    try {
        const token = await getToken();
        if (!token) {
            toast.warning("Please sign in to bookmark roles.");
            return false;
        }

        const { data } = await axios.post(
            backendUrl + "/api/users/save-job",
            { jobId },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        if (data.success) {
            toast.success(data.message);
            fetchSavedJobs();
            return true;
        } else {
            toast.error(data.message);
            return false;
        }
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        return false;
    }
};

// Function to Remove a Saved Job
const removeSavedJob = async (jobId) => {
    try {
        const token = await getToken();
        if (!token) return false;

        const { data } = await axios.post(
            backendUrl + "/api/users/remove-saved-job",
            { jobId },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        if (data.success) {
            toast.success(data.message);
            fetchSavedJobs();
            return true;
        } else {
            toast.error(data.message);
            return false;
        }
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        return false;
    }
};

useEffect(() => {
    fetchJobs();

    const storedCompanyToken = localStorage.getItem('companyToken');

    if (storedCompanyToken) {
      setCompanyToken(storedCompanyToken);
    }
  }, []);

  useEffect(() => {
    if (companyToken) {
      fetchCompanyData();
    }
  }, [companyToken]);

  useEffect(() => {
    if (companyData) {
      const storedCompanyData = JSON.stringify(companyData);
      localStorage.setItem('companyData', storedCompanyData);
    } else {
      localStorage.removeItem('companyData');
    }
  }, [companyData]);

  useEffect(() => {
    const storedCompanyData = localStorage.getItem('companyData');
    if (storedCompanyData) {
      setCompanyData(JSON.parse(storedCompanyData));
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchUserApplications();
      fetchSavedJobs();
    } else {
      setUserData(null);
      setUserApplications(null);
      setSavedJobs([]);
    }
  }, [user]);
  

    
    const value = {
        searchFilter, setSearchFilter,
        setIsSearched, isSearched,
        jobs, setJobs,
        setShowRecruiterLogin, showRecruiterLogin,
        companyToken, setCompanyToken,
        companyData, setCompanyData,
        backendUrl, 
        userData, setUserData,
        userApplications, setUserApplications,
        fetchUserData,
        fetchUserApplications,
        savedJobs, setSavedJobs,
        fetchSavedJobs,
        saveJob,
        removeSavedJob
      
    }

    

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}