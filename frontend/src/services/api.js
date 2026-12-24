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

const apiBaseUrl = resolveApiBaseUrl();
const apiOrigin = /^https?:\/\//i.test(apiBaseUrl)
  ? apiBaseUrl.replace(/\/api\/?$/i, "")
  : "";

const normalizeMediaUrls = (value) => {
  if (!apiOrigin || value === null || value === undefined) return value;
  if (typeof value === "string") {
    if (value.startsWith("/api/media/file/") || value.startsWith("/uploads/")) {
      return `${apiOrigin}${value}`;
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(normalizeMediaUrls);
  }
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeMediaUrls(v);
    }
    return out;
  }
  return value;
};

const api = axios.create({
  baseURL: apiBaseUrl,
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
  (response) => {
    if (apiOrigin && response?.data) {
      response.data = normalizeMediaUrls(response.data);
    }
    return response;
  },
  (error) => {
    const message =
      error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export default api;
