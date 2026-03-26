import axios from 'axios';

const API_URL = "http://localhost:8000";

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginUser = async (username, password) => {
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);
    const res = await axios.post(`${API_URL}/auth/login`, formData, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
    return res.data;
};

export const registerUser = async (username, password) => {
    const res = await axios.post(`${API_URL}/auth/register`, { username, password });
    return res.data;
};

export const uploadData = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/data/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
};

// Analytics API commands
export const getDashboardMetrics = () => api.get('/analytics/metrics');
export const getRevenueByGender = () => api.get('/analytics/revenue-by-gender');
export const getRevenueByCategory = () => api.get('/analytics/revenue-by-category');
export const getRevenueByAgeGroup = () => api.get('/analytics/revenue-by-age-group');
export const getHighSpendingDiscountUsers = () => api.get('/analytics/high-spending-discount-users');
export const getTopRatedProducts = () => api.get('/analytics/top-rated-products');
export const getShippingImpact = () => api.get('/analytics/shipping-impact');
export const getSubscriptionAnalysis = () => api.get('/analytics/subscription-analysis');
export const getDiscountReliance = () => api.get('/analytics/discount-reliance');
export const getCustomerSegmentation = () => api.get('/analytics/customer-segmentation');
export const getCategoryBestsellers = () => api.get('/analytics/category-bestsellers');
export const getInsights = () => api.get('/analytics/insights');
export const getCustomerDirectory = () => api.get('/analytics/directory');

export default api;
