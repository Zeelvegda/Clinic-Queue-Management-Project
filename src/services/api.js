import axios from "axios";

export const api = axios.create({
  baseURL: "https://cmsback.sampaarsh.cloud", 
    headers:{
        "Content-Type":"application/json"
    }
});

// Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
