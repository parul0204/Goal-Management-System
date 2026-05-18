import axios from 'axios';

// Exporting directly as default at creation prevents compilation issues
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// Outbound request hook interceptor
axiosClient.interceptors.request.use(
  (config) => {
    const localStore = localStorage.getItem('portal_user');
    if (localStore) {
      const parsed = JSON.parse(localStore);
      if (parsed?.token) {
        config.headers.Authorization = `Bearer ${parsed.token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Inbound response interceptor to handle authentication failures
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Session signature expired. Cleaning storage state instances...');
      localStorage.removeItem('portal_user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login?session_expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;