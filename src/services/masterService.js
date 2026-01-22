import api from "./api";

export const getFrequencyById = (id) =>
  api.get(`/frequency/${id}`);

export const getServiceById = (id) =>
  api.get(`/service/${id}`);

export const getShiftById = (id) =>
  api.get(`/shift/${id}`);

export const getTalentById = (id) =>
  api.get(`/talent/${id}`);
