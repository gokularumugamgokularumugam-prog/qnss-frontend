import api from "./api";

export const login = async ({ mobileNumber, otp }) => {
  const formData = new FormData();
  formData.append("mobileNumber", mobileNumber);
  formData.append("otp", otp);

  const response = await api.post("/auth/login", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

