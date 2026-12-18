import axios from "axios";

const DEFAULT_PROD_API = "https://ts-advertising.onrender.com/api";

const resolveApiBaseUrl = () => {
  const rawEnv = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
  const isLocalHost =
    typeof window !== "undefined" &&
    ["localhost", "127.0.0.1"].includes(window.location.hostname);

  if (isLocalHost) {
    return rawEnv && !rawEnv.includes("xxxx") ? rawEnv : "/api";
  }

  if (!rawEnv || rawEnv.includes("ts-advertising-xxxx") || rawEnv.includes("localhost")) {
    return DEFAULT_PROD_API;
  }

  return rawEnv;
};

const api = axios.create({
  baseURL: resolveApiBaseUrl(),
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ts_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export default api;
