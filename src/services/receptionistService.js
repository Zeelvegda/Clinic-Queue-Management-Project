import { api } from "./api";

export const getDailyQueue = async (date) => {
  try {
    const response = await api.get("/queue", { params: { date } });
    return response.data;
  } catch (error) {
    console.error("Get daily queue error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to fetch queue"
    };
  }
};

export const updateQueueStatus = async (queueId, status) => {
  try {
    const response = await api.patch(`/queue/${queueId}`, { status });
    return response.data;
  } catch (error) {
    console.error("Update queue status error:", error.response?.data || error.message);
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Failed to update queue status"
    };
  }
};
