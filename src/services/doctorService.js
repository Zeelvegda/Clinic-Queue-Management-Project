import { api } from "./api";

export const getDoctorQueue = async () => {
  try {
    const response = await api.get("/doctor/queue");
    return response.data;
  } catch (error) {
    console.error("Get doctor queue error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to fetch doctor queue"
    };
  }
};

export const addPrescription = async (appointmentId, data) => {
  try {
    const response = await api.post(`/prescriptions/${appointmentId}`, data);
    return response.data;
  } catch (error) {
    console.error("Add prescription error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to add prescription"
    };
  }
};

export const addReport = async (appointmentId, data) => {
  try {
    const response = await api.post(`/reports/${appointmentId}`, data);
    return response.data;
  } catch (error) {
    console.error("Add report error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to add report"
    };
  }
};
