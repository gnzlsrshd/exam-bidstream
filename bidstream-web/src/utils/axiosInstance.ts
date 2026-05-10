import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ??
  (import.meta.env.DEV ? "" : "http://localhost:3000");

export const axiosInstance = axios.create({
  baseURL,
});
