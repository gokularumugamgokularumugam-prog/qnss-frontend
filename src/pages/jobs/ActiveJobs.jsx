import { useEffect, useState } from "react";
import { getActiveJobs, startJob, stopJob } from "../../services/jobService";
import { getEmployeeId } from "../../utils/auth";
import "./ActiveJob.css";

const ActiveJobs = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [processingJobs, setProcessingJobs] = useState(new Set());
  const [stopJobModal, setStopJobModal] = useState(null);
  const [selectedImages, setSelectedImages] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const employeeId = getEmployeeId();
      if (!employeeId) {
        setError("Employee ID not found. Please log in again.");
        return;
      }
      const res = await getActiveJobs(employeeId);
      setCompanies(res.activeJobs || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load jobs. Please try again."
      );
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStartJob = async (jobObjectId, companyId) => {
    try {
      setProcessingJobs((prev) => new Set(prev).add(jobObjectId));
      const employeeId = getEmployeeId();
      await startJob(employeeId, companyId, jobObjectId);
      await fetchJobs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to start job. Please try again."
      );
      console.error("Error starting job:", err);
    } finally {
      setProcessingJobs((prev) => {
        const updated = new Set(prev);
        updated.delete(jobObjectId);
        return updated;
      });
    }
  };

  const handleStopJob = async (jobObjectId) => {
    try {
      setProcessingJobs((prev) => new Set(prev).add(jobObjectId));
      const employeeId = getEmployeeId();
      if (!selectedImages || selectedImages.length === 0) {
        setError("Please select at least one image to stop the job.");
        setProcessingJobs((prev) => {
          const updated = new Set(prev);
          updated.delete(jobObjectId);
          return updated;
        });
        return;
      }
      await stopJob(employeeId, jobObjectId, selectedImages);
      setStopJobModal(null);
      setSelectedImages([]);
      await fetchJobs();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to stop job. Please try again."
      );
      console.error("Error stopping job:", err);
    } finally {
      setProcessingJobs((prev) => {
        const updated = new Set(prev);
        updated.delete(jobObjectId);
        return updated;
      });
    }
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  const openStopModal = (jobObjectId) => {
    setStopJobModal(jobObjectId);
    setSelectedImages([]);
  };

  const closeStopModal = () => {
    setStopJobModal(null);
    setSelectedImages([]);
  };

  if (loading) {
    return (
      <div className="page">
        <h1 className="page-title">Active Jobs</h1>
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Active Jobs</h1>

      {error && <div className="error-alert">{error}</div>}

      {companies.length === 0 ? (
        <div className="empty-state">
          <p>No active jobs at the moment.</p>
        </div>
      ) : (
        <div className="jobs-container">
          {companies.map((company) => (
            <div className="company-card" key={company._id}>
              <div className="company-header">
                <h2 className="company-name">{company.company_name}</h2>
                <p className="company-address">{company.address}</p>
              </div>

              {company.area && company.area.length > 0 ? (
                company.area.map((area) => (
                  <div key={area.name} className="area-section">
                    <h3 className="area-title">📍 {area.name}</h3>

                    {area.objects && area.objects.length > 0 ? (
                      <div className="objects-grid">
                        {area.objects.map((obj) => (
                          <div key={obj._id} className="job-card">
                            <div className="job-info">
                              <h4 className="object-name">{obj.objectName}</h4>
                              <div className="job-details">
                                <div className="detail-item">
                                  <span className="detail-label">Service:</span>
                                  <span className="detail-value">
                                    {obj.serviceType?.name || "N/A"}
                                  </span>
                                </div>
                                <div className="detail-item">
                                  <span className="detail-label">
                                    Frequency:
                                  </span>
                                  <span className="detail-value">
                                    {obj.frequency?.frequency_type || "N/A"}
                                  </span>
                                </div>
                                <div className="detail-item">
                                  <span className="detail-label">Status:</span>
                                  <span
                                    className={`status-badge status-${
                                      obj.isCompleted
                                        ? "completed"
                                        : obj.isProcessing
                                        ? "processing"
                                        : "pending"
                                    }`}
                                  >
                                    {obj.isProcessing
                                      ? "🔄 In Progress"
                                      : obj.isCompleted
                                      ? "✓ Completed"
                                      : "⏳ Pending"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="job-actions">
                              {!obj.isProcessing && !obj.isCompleted && (
                                <button
                                  className="btn btn-start"
                                  onClick={() =>
                                    handleStartJob(obj._id, company._id)
                                  }
                                  disabled={processingJobs.has(obj._id)}
                                >
                                  {processingJobs.has(obj._id)
                                    ? "Starting..."
                                    : "▶ Start Job"}
                                </button>
                              )}

                              {obj.isProcessing && (
                                <button
                                  className="btn btn-stop"
                                  onClick={() => openStopModal(obj._id)}
                                  disabled={processingJobs.has(obj._id)}
                                >
                                  {processingJobs.has(obj._id)
                                    ? "Stopping..."
                                    : "⏹ Stop Job"}
                                </button>
                              )}

                              {obj.isCompleted && (
                                <div className="btn btn-completed">
                                  ✓ Completed
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="no-objects">No job objects in this area.</p>
                    )}
                  </div>
                ))
              ) : (
                <p className="no-areas">No areas available for this company.</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Stop Job Modal with Image Upload */}
      {stopJobModal && (
        <div className="modal-overlay" onClick={closeStopModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Stop Job - Upload Images</h2>
              <button
                className="modal-close"
                onClick={closeStopModal}
                type="button"
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-text">
                Images are required to stop this job. Please upload at least one
                image.
              </p>

              <div className="image-upload-section">
                <label className="upload-label">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="file-input"
                  />
                  <span className="upload-btn">📷 Select Images</span>
                </label>

                {selectedImages.length > 0 && (
                  <div className="selected-images">
                    <p className="image-count">
                      {selectedImages.length} image
                      {selectedImages.length !== 1 ? "s" : ""} selected
                    </p>
                    <ul className="image-list">
                      {selectedImages.map((file, idx) => (
                        <li key={idx}>{file.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={closeStopModal}
                type="button"
              >
                Cancel
              </button>
              <button
                className="btn btn-stop"
                onClick={() => handleStopJob(stopJobModal)}
                disabled={
                  selectedImages.length === 0 ||
                  processingJobs.has(stopJobModal)
                }
              >
                {processingJobs.has(stopJobModal) ? "Stopping..." : "Stop Job"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveJobs;
