import axios from "axios";
import { useUserStore } from "@/stores";

const request = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

// Request interceptor — attach JWT
request.interceptors.request.use(
  (config) => {
    const token = useUserStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor — unified error handling
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.log(error)
    const status = error?.response?.status;
    if (status === 401) {
      // Token expired / invalid → force logout
      // useUserStore.getState().logout();
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default request;
