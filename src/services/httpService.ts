import axios from "axios";

const app = axios.create({
  baseURL:process.env.NEXT_PUBLIC_BASE_URL
});

app.interceptors.request.use(
  (res) => res,
  (err) => Promise.reject(err)
);

app.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalConfig = err.config;
    if (err?.response?.status === 401 && !originalConfig._retry) {
      originalConfig._retry = true;
      try {
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh`,
          { withCredentials: true }
        );
        if (data) return app(originalConfig);
      } catch (error) {
        return Promise.reject(error);
      }
      Promise.reject(err);
    }
  }
);

const http = {
  get: app.get,
  patch: app.patch,
  put: app.put,
  post: app.post,
  delete: app.delete,
};

export default http;
