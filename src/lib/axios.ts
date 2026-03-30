import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api', // Mock URL
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  // Get token directly from local storage for stability
  const storageStr = localStorage.getItem('auth-storage');
  if (storageStr) {
    try {
      const state = JSON.parse(storageStr).state;
      if (state && state.token) {
        config.headers.Authorization = `Bearer ${state.token}`;
      }
    } catch (e) {
      console.error("Failed to parse auth token", e);
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
