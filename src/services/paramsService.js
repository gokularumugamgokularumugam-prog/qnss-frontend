import axios from "../utils/axios";

export const getFrequencies = () => axios.get("/frequency");
export const createFrequency = (data) => axios.post("/frequency", data);

export const getServices = () => axios.get("/service");
export const createService = (data) => axios.post("/service", data);

export const getShifts = () => axios.get("/shift");
export const createShift = (data) => axios.post("/shift", data);

export const getTalents = () => axios.get("/talent");
export const createTalent = (data) => axios.post("/talent", data);
