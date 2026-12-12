
import axios from "axios";

const allowedDomain = "http://localhost:5000";

const api = axios.create({
  baseURL: allowedDomain,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const requestUrl = new URL(config.url, config.baseURL);

  if (requestUrl.origin !== allowedDomain) {
    return Promise.reject(
      new Error("Blocked: Unauthorized API domain")
    );
  }

  return config;
});

export default api;
