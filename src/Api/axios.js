import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://amazonclone-2025backend.onrender.com",
});

export { axiosInstance };
