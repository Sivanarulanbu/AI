import axios from 'axios';

const API_URL = 'http://localhost:8000/api/';

export const login = async (username, password) => {
    const response = await axios.post(`${API_URL}login/`, { username, password });
    if (response.data.access) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
    }
    return response.data;
};

export const register = async (username, email, password) => {
    const response = await axios.post(`${API_URL}register/`, { username, email, password });
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
};

export const getAccessToken = () => localStorage.getItem('access_token');

// Axios interceptor for adding JWT token to requests
axios.interceptors.request.use(
    (config) => {
        const token = getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
