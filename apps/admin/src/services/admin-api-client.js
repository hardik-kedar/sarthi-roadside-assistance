import axios from 'axios';

export const adminApiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true
});

