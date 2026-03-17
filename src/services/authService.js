// import { api } from "./api";


// export const loginService=async (data)=>{
//     const response=await api.post("/auth/login",data);
//     if(!response.data.error){
//         localStorage.setItem("token",response.data.data.token);
//         const userData=atob(response.data.data.token.split(".")[1]);
//         localStorage.setItem("user",JSON.stringify(userData));
  
//     }
//     return response.data;
// }

// export const logoutService=()=>{
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
// }

// export const getUserData= ()=>{
//     return JSON.parse(localStorage.getItem("user"))
// }

// export const getToken=()=>{
//     return localStorage.getItem("token");
// }

import { api } from "./api";

export const loginService = async (data) => {
  try {
    const response = await api.post("/auth/login", data);

    const token = response.data.token;
    const user = response.data.user;

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    return response.data;
  } catch (error) {
    const apiError = error.response?.data?.error || error.response?.data?.message;
    return {
      error: apiError || "Login failed"
    };
  }
};

export const logoutService = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getUserData = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const getToken = () => {
  return localStorage.getItem("token");
};