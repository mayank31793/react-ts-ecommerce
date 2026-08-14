import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");

      const res = await axios.post(
        "https://dummyjson.com/auth/refresh",
        {
          refreshToken,
          expiresInMins: 30,
        }
      );

      const newToken = res.data.accessToken;

      localStorage.setItem("accessToken", newToken);

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest); // Retry the failed request
    }

    return Promise.reject(error);
  }
);

export default api;