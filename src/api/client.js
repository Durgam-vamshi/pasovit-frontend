import axios from "axios";

const api = axios.create({
    baseURL: "https://pasovit-backend-2.onrender.com/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
