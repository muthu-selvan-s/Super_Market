
import axios from "axios";

const DEFAULT_API_URL = "http://localhost:5000";

const getApiBaseUrl = (configuredApiUrl) => {
  const candidate = configuredApiUrl?.trim();

  if (!candidate) {
    return DEFAULT_API_URL;
  }

  try {
    const url = new URL(candidate);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("VITE_API_URL must use HTTP or HTTPS.");
    }

    return url.origin;
  } catch {
    console.error(
      "Invalid VITE_API_URL. Set it to a raw absolute HTTP(S) backend URL. Falling back to http://localhost:5000."
    );
    return DEFAULT_API_URL;
  }
};

export const API_BASE_URL = getApiBaseUrl(import.meta.env.VITE_API_URL);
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
