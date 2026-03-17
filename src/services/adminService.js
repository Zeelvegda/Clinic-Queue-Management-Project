import { api } from "./api";

export const createUser = async (userData) => {
  try {
    const response = await api.post("/admin/users", userData);
    return response.data;
  } catch (error) {
    console.error("Create user error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to create user"
    };
  }
};

export const getUsers = async () => {
  try {
    const response = await api.get("/admin/users");
    return response.data;
  } catch (error) {
    console.error("Get users error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to fetch users"
    };
  }
};

export const getClinicInfo = async () => {
  try {
    const response = await api.get("/admin/clinic");
    return response.data;
  } catch (error) {
    console.error("Get clinic info error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to fetch clinic info"
    };
  }
};
