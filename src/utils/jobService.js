import api from "../utils/api";

// Get active jobs
export const getActiveJobs = async (employeeId) => {
  const res = await api.get(`/app/customer/active/${employeeId}`);
  return res.data;
};

// Start job
export const startJob = async (jobObjectId) => {
  return api.post("/job/start", {
    jobObjectId,
  });
};

// Stop job (with images later if needed)
export const stopJob = async (jobObjectId, images = []) => {
  const formData = new FormData();
  formData.append("jobObjectId", jobObjectId);

  images.forEach((img) => {
    formData.append("images", img);
  });

  return api.post("/job/stop", formData);
};

