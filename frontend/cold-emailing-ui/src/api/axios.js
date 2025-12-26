import axios from "axios";
import { logout, isTokenExpired } from "../auth/authUtils";

export const api = axios.create({
  baseURL: "http://localhost:5105/api"
});

// Attach token
api.interceptors.response.use(
  res => res,
  async error => {
    const originalRequest = error.config;

    // 🔥 DO NOT retry auth endpoints
    if (originalRequest.url.includes("/auth/login")) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch {
        logout();
      }
    }

    return Promise.reject(error);
  }
);