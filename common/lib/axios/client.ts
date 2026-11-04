import axios from "axios";

const TOKEN_KEY = "hr_token";

const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      typeof window !== "undefined"
    ) {
      localStorage.removeItem(TOKEN_KEY);

      if (!window.location.pathname.startsWith("/hr/login")) {
        window.location.href = "/hr/login";
      }
    }
    return Promise.reject(error);
  }
);

export { client, TOKEN_KEY };
export default client;
