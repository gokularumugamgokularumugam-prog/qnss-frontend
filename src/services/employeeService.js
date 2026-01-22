import api from "./api";

// Get all employees
export const getEmployees = async () => {
  const res = await api.get("/employee");

  // 🔥 MATCH BACKEND RESPONSE
  return res.data.employees || [];
};

// Create employee
export const createEmployee = async (formData) => {
  const res = await api.post("/employee", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// Get employee by ID
export const getEmployeeById = async (id) => {
  const res = await api.get(`/employee/${id}`);
  return res.data.employee;
};

// Update employee
export const updateEmployee = async (id, formData) => {
  const res = await api.put(`/employee/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// Delete employee
export const deleteEmployee = async (id) => {
  const res = await api.delete(`/employee/${id}`);
  return res.data;
};
