import api from "./api";

// Active jobs (employee-based)
export const getActiveJobs = async (employeeId) => {
  const response = await api.get(`/app/customer/active/${employeeId}`);
  return response.data;
};

// Completed jobs (employee-based) with optional filters
export const getCompletedJobs = async (employeeId, filters = {}) => {
  const params = new URLSearchParams();

  if (filters.today) {
    params.append("today", "true");
  }

  if (filters.fromDate) {
    params.append("fromDate", filters.fromDate);
  }

  if (filters.toDate) {
    params.append("toDate", filters.toDate);
  }

  if (filters.page) {
    params.append("page", filters.page);
  }

  if (filters.limit) {
    params.append("limit", filters.limit);
  }

  if (filters.sortBy) {
    params.append("sortBy", filters.sortBy);
  }

  if (filters.order) {
    params.append("order", filters.order);
  }

  const queryString = params.toString();
  const url = `/app/customer/completed/${employeeId}${
    queryString ? `?${queryString}` : ""
  }`;

  const response = await api.get(url);
  return response.data;
};

// Start job with required parameters
export const startJob = async (employeeId, companyId, objectId) => {
  const response = await api.post("/job/start", {
    employeeId,
    companyId,
    objectId,
  });
  return response.data;
};

// Stop job with required parameters and optional images
export const stopJob = async (employeeId, objectId, images = []) => {
  const formData = new FormData();
  formData.append("employeeId", employeeId);
  formData.append("objectId", objectId);

  if (images && images.length > 0) {
    images.forEach((img) => {
      formData.append("images", img);
    });
  }

  const response = await api.post("/job/stop", formData);
  return response.data;
};
