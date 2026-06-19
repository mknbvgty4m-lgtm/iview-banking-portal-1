import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { getAuthToken, refreshAuthToken, clearAuthCookies } from '../utils/security';

const pendingRequests = new Map<string, Promise<any>>();

const axiosInstance = axios.create({
  baseURL: (import.meta.env.VITE_API_BASE_URL as string) || 'https://api.example.com',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = getAuthToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.params)}:${JSON.stringify(config.data)}`;
    if (pendingRequests.has(requestKey)) {
      return pendingRequests.get(requestKey) as Promise<any>;
    }

    const requestPromise = Promise.resolve(config);
    pendingRequests.set(requestKey, requestPromise);

    return requestPromise.finally(() => {
      pendingRequests.delete(requestKey);
    });
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    if (!originalRequest) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshed = await refreshAuthToken();
        if (refreshed) {
          const token = getAuthToken();
          if (token && originalRequest.headers) {
            (originalRequest.headers as Record<string, string>).Authorization = `Bearer ${token}`;
          }
          return axiosInstance(originalRequest);
        }
      } catch {
        clearAuthCookies();
        window.location.href = '/auth/login';
      }
    }

    if (error.response?.status === 403) {
      window.location.href = '/auth/unauthorized';
    }

    return Promise.reject(error);
  }
);

export { axiosInstance };
