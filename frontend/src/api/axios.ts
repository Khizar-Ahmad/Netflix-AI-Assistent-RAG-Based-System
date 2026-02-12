import store from "../store/store";
import axios from "axios";
import { apiBaseURL } from "./endPoints";
// import { authLinks } from "@/static/appLinks";
import { setToken } from "../store/slices/authSlice";
import { setUser } from "../store/slices/userSlice";

export const axiosInstance = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL,
  baseURL: apiBaseURL,
  headers: {
    "Content-Type": "multipart/form-data",
    "ngrok-skip-browser-warning": "true",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const state = store.getState();
    // const resetToken = state.auth.resetToken;
    console.log(store.getState());
    const token = state.auth.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      store.dispatch(setToken(""));
      store.dispatch(setUser({}));
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
