import axios from "axios";

// the base url now has /api

const api = axios.create({
  baseURL: "https://luxhome-api.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor for token
api.interceptors.request.use(
  (config) => {
    // We can't use the store directly here due to SSR/Next.js client issues
    // Using localStorage directly for simplicity in the interceptor
    if (typeof window !== "undefined") {
      const authData = localStorage.getItem("luxhome-auth");
      if (authData) {
        const { state } = JSON.parse(authData);
        const token = state.accessToken || state.onboardingToken;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
