import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ActiveJobs from "./ActiveJobs";
import CompletedJobs from "./CompletedJobs";
import "./ToggleTabs.css";

const ToggleTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Sync active tab with URL
  const getActiveTabFromPath = () => {
    if (location.pathname.includes("/jobs/completed")) return "completed";
    return "active";
  };

  const [activeTab, setActiveTab] = useState(getActiveTabFromPath());

  // Update tab when URL changes
  useEffect(() => {
    setActiveTab(getActiveTabFromPath());
  }, [location.pathname]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    navigate(`/jobs/${tabId}`);
  };

  return (
    <div className="toggle-tabs-container">
      <div className="toggle-tabs-header">
        <div className="toggle-control">
          <button
            className={`toggle-btn ${activeTab === "active" ? "active" : ""}`}
            onClick={() => handleTabChange("active")}
            aria-pressed={activeTab === "active"}
            type="button"
          >
            <span className="toggle-icon">⚡</span>
            <span className="toggle-label">Active Jobs</span>
          </button>

          <button
            className={`toggle-btn ${activeTab === "completed" ? "active" : ""}`}
            onClick={() => handleTabChange("completed")}
            aria-pressed={activeTab === "completed"}
            type="button"
          >
            <span className="toggle-icon">✅</span>
            <span className="toggle-label">Completed Jobs</span>
          </button>
        </div>
      </div>

      <div className="toggle-tabs-content">
        {activeTab === "active" && <ActiveJobs />}
        {activeTab === "completed" && <CompletedJobs />}
      </div>
    </div>
  );
};

export default ToggleTabs;
