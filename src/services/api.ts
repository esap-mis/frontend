import axios, { AxiosInstance } from 'axios';
import { getToken } from '@/hooks/useAuth';

const createApi = (): AxiosInstance => {
  const api = axios.create({
    baseURL: '/api',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!error.response) {
        return Promise.reject(new Error("Сервер недоступен. Проверьте, что бэкенд запущен на порту 8080."));
      }
      if (error.response.status === 401) {
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return api;
};

export const api = createApi();
