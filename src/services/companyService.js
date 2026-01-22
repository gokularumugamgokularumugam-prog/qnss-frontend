import api from "./api";

// Get all companies
export const getCompanies = async () => {
  const res = await api.get("/customer");
  return res.data.companies || [];
};

// Create company
export const createCompany = async (formData) => {
  const res = await api.post("/customer", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Get company by ID
export const getCompanyById = async (id) => {
  const res = await api.get(`/customer/${id}`);
  return res.data.data || res.data.company;
};

// Update company
export const updateCompany = async (id, formData) => {
  const res = await api.put(`/customer/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

// Delete company
export const deleteCompany = async (id) => {
  const res = await api.delete(`/customer/${id}`);
  return res.data;
};
