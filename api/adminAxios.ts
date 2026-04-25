import axios from "axios";
import Cookies from "js-cookie";

const adminAxios = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:1500/api",
});

adminAxios.interceptors.request.use(
  (config) => {
    const token = Cookies.get("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

adminAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      !error.config.url.includes("/auth/login")
    ) {
      Cookies.remove("admin_token", { path: "/" });
      if (
        typeof window !== "undefined" &&
        window.location.pathname !== "/admin-login"
      ) {
        window.location.href = "/admin-login";
      }
    }
    return Promise.reject(error);
  },
);

export default adminAxios;
