import axios from 'axios';

const api = axios.create({
    baseURL: 'https://bifold-backend.onrender.com/api/v1',
    withCredentials: true, // Important for cookies (refresh tokens)
    headers: {
        'Content-Type': 'application/json',
    }
});

// Request Interceptor: Attach Token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor: Handle 401/RefreshToken
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If 401 (Unauthorized) and not already retrying
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                // Here we would typically hit the refresh token endpoint.
                // For now, assuming standard logout flow if 401 occurs repeatedly.
                // Implementing robust refresh logic requires a dedicated endpoint response handling.
                // If refresh fails:
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                window.location.href = '/login';
            } catch (err) {
                return Promise.reject(err);
            }
        }
        return Promise.reject(error);
    }
);

export default api;
