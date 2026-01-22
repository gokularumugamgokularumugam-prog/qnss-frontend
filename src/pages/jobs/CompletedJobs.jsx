import { useEffect, useState, useMemo } from "react";
import { getCompletedJobs } from "../../services/jobService";
import { getEmployeeId } from "../../utils/auth";
import "./CompletedJobs.css";

const CompletedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [expandedJobImages, setExpandedJobImages] = useState(null);

  // Filter states
  const [filterToday, setFilterToday] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;

  // Helper function to ensure full URL for images
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";

    // If already a full URL (but not localhost), return as is
    if (
      (imagePath.startsWith("http://") || imagePath.startsWith("https://")) &&
      !imagePath.includes("localhost:")
    ) {
      return imagePath;
    }

    // Extract the clean path if it's a legacy localhost URL
    let cleanPath = imagePath;
    if (imagePath.includes("localhost:")) {
      const parts = imagePath.split("uploads/");
      if (parts.length > 1) {
        cleanPath = "uploads/" + parts[1];
      }
    }

    // Remove leading slash if present
    if (cleanPath.startsWith("/")) {
      cleanPath = cleanPath.substring(1);
    }

    const baseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api")
      .replace(/\/api$/, "");

    return `${baseUrl}/${cleanPath}`;
  };

  useEffect(() => {
    fetchCompletedJobs();
  }, [filterToday, fromDate, toDate, currentPage]);

  const fetchCompletedJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const employeeId = getEmployeeId();

      if (!employeeId) {
        setError("Employee ID not found. Please log in again.");
        return;
      }

      const filters = {
        ...(filterToday && { today: true }),
        ...(fromDate && { fromDate }),
        ...(toDate && { toDate }),
        page: currentPage,
        limit: pageSize,
        sortBy: "createdAt",
        order: "desc",
      };

      const res = await getCompletedJobs(employeeId, filters);
      const jobsArray = res.completedJobs || res.data || [];
      setJobs(jobsArray);
    } catch (err) {
      console.error("Error fetching completed jobs:", err);
      setError(
        err.response?.data?.message ||
        "Failed to load completed jobs. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const employee = useMemo(() => {
    if (jobs.length > 0 && jobs[0].employee) {
      return jobs[0].employee;
    }
    return null;
  }, [jobs]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const ImageModal = ({ imageUrl, onClose }) => {
    return (
      <div className="image-modal-overlay" onClick={onClose}>
        <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}>✕</button>
          <img
            src={imageUrl}
            alt="Full view"
            className="modal-image"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect width="800" height="600" fill="%23f1f5f9"/%3E%3Ctext x="50%25" y="50%25" font-size="18" fill="%2394a3b8" text-anchor="middle" dy=".3em"%3EImage Not Found%3C/text%3E%3C/svg%3E';
            }}
          />
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="page">
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading History...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="history-header-section">
        <div className="breadcrumb">Dashboard / Completed Jobs</div>
        <h1 className="page-title">Work History</h1>
      </div>

      {employee && (
        <div className="employee-profile-banner">
          <div className="profile-main-info">
            <div className="profile-avatar-wrapper">
              <img
                src={getImageUrl(employee.profileimages)}
                alt={employee.name}
                className="profile-avatar-circle"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=3b82f6&color=fff`;
                }}
              />
            </div>
            <div className="profile-text-info">
              <h2 className="profile-name">{employee.name}</h2>
              <p className="profile-role">{employee.role || "Staff Member"}</p>
              <div className="profile-tags">
                <span className="info-tag">{employee.email}</span>
                <span className="info-tag">{employee.mobileNumber}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="action-bar">
        <div className="filter-pills">
          <button
            className={`pill ${filterToday ? "active" : ""}`}
            onClick={() => { setFilterToday(!filterToday); setCurrentPage(1); }}
          >
            Today
          </button>

          <div className="date-picker-group">
            <input
              type="date"
              value={fromDate}
              onChange={(e) => { setFromDate(e.target.value); setCurrentPage(1); }}
              className="glass-input"
            />
            <span className="arrow">→</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => { setToDate(e.target.value); setCurrentPage(1); }}
              className="glass-input"
            />
          </div>

          <button className="pill reset" onClick={() => { setFilterToday(false); setFromDate(""); setToDate(""); setCurrentPage(1); }}>
            Reset
          </button>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📂</div>
          <p>No job history found for this period.</p>
        </div>
      ) : (
        <div className="history-grid">
          {jobs.map((job) => (
            <div className="job-record-card" key={job._id}>
              <div className="card-top">
                <div className="company-context">
                  <h3 className="comp-name">{job.company?.company_name || "Unknown Company"}</h3>
                  <p className="comp-loc">{job.company?.address || "Location unavailable"}</p>
                </div>
                <div className="status-label">DONE</div>
              </div>

              <div className="card-body">
                <div className="main-task">
                  <h4 className="task-obj">{job.objectName}</h4>
                  <span className="area-label">{job.areaName}</span>
                </div>

                <div className="task-metrics">
                  <div className="metric">
                    <span className="m-label">Completed On</span>
                    <span className="m-val">{formatDate(job.createdAt)}</span>
                  </div>
                  <div className="metric">
                    <span className="m-label">Duration</span>
                    <span className="m-val">{job.hoursWorked || "N/A"}</span>
                  </div>
                </div>

                <div className="job-images-grid">
                  {job.images && job.images.length > 0 ? (
                    <>
                      <div className="thumb-gallery">
                        {job.images.slice(0, 4).map((img, idx) => (
                          <div key={idx} className="thumb-item" onClick={() => setSelectedImage(getImageUrl(img))}>
                            <img src={getImageUrl(img)} alt="Job" onError={(e) => e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect width="150" height="150" fill="%23f1f5f9"/%3E%3Ctext x="50%25" y="50%25" font-size="14" fill="%2394a3b8" text-anchor="middle" dy=".3em"%3EError%3C/text%3E%3C/svg%3E'} />
                            {idx === 3 && job.images.length > 4 && (
                              <div className="more-overlay">+{job.images.length - 4}</div>
                            )}
                          </div>
                        ))}
                      </div>
                      {job.images.length > 4 && (
                        <button className="view-all-btn" onClick={() => {
                          // For simplicity, we just set the first image as selected
                          setSelectedImage(getImageUrl(job.images[0]));
                        }}>
                          View All {job.images.length} Photos
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="no-photos-msg">No images uploaded for this task.</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};

export default CompletedJobs;
