
import axios from "axios";

const DEFAULT_API_URL = "http://localhost:5000";
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

export const API_BASE_URL = (
  configuredApiUrl || DEFAULT_API_URL
).replace(/\/+$/, "");

const allowedOrigin = new URL(API_BASE_URL).origin;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL);

  if (requestUrl.origin !== allowedOrigin) {
    return Promise.reject(
      new Error("Blocked: Unauthorized API domain")
    );
  }

  return config;
});

export const logApiError = (context, error) => {
  console.error(context, {
    message: error?.message,
    code: error?.code,
    status: error?.response?.status,
    statusText: error?.response?.statusText,
    data: error?.response?.data,
    url: error?.config?.url,
    method: error?.config?.method,
  });
};

export default api;
