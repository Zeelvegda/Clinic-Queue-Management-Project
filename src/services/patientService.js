import { api } from "./api";

const extractError = (error) => {
  const apiError = error.response?.data?.error || error.response?.data?.message;
  return apiError || "Something went wrong";
};

export const bookAppointment = async (data) => {
  try {
    const response = await api.post("/appointments", data);
    return response.data;
  } catch (error) {
    return { error: extractError(error) };
  }
};

export const getMyAppointments = async () => {
  try {
    const response = await api.get("/appointments/my");
    return response.data;
  } catch (error) {
    return { error: extractError(error) };
  }
};

export const getMyPrescriptions = async () => {
  try {
    const response = await api.get("/prescriptions/my");
    return response.data;
  } catch (error) {
    return { error: extractError(error) };
  }
};

export const getMyReports = async () => {
  try {
    const response = await api.get("/reports/my");
    return response.data;
  } catch (error) {
    return { error: extractError(error) };
  }
};

export const getAppointmentDetails = async (id) => {
  try {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  } catch (error) {
    return { error: extractError(error) };
  }
};