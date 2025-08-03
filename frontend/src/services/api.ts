import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (fullName: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { fullName, email, password });
    return response.data;
  },

  getMe: async (token: string) => {
    const response = await api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (resetToken: string, newPassword: string) => {
    const response = await api.post('/auth/reset-password', { resetToken, newPassword });
    return response.data;
  },
};

export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (data: { fullName?: string }) => {
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  uploadProfileImage: async (file: File) => {
    const formData = new FormData();
    formData.append('profileImage', file);
    const response = await api.post('/users/profile/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },
};

export const websiteAPI = {
  getTemplates: async () => {
    const response = await api.get('/websites/templates');
    return response.data;
  },

  getWebsites: async () => {
    const response = await api.get('/websites');
    return response.data;
  },

  createWebsite: async (data: { name: string; template?: string }) => {
    const response = await api.post('/websites', data);
    return response.data;
  },

  getWebsite: async (id: string) => {
    const response = await api.get(`/websites/${id}`);
    return response.data;
  },

  updateWebsite: async (id: string, data: any) => {
    const response = await api.put(`/websites/${id}`, data);
    return response.data;
  },

  deleteWebsite: async (id: string) => {
    const response = await api.delete(`/websites/${id}`);
    return response.data;
  },

  createPage: async (websiteId: string, data: { name: string; slug: string }) => {
    const response = await api.post(`/websites/${websiteId}/pages`, data);
    return response.data;
  },
};

export const paymentAPI = {
  createOrder: async (subscription: 'basic' | 'standard') => {
    const response = await api.post('/payments/create-order', { subscription });
    return response.data;
  },

  captureOrder: async (orderId: string) => {
    const response = await api.post('/payments/capture-order', { orderId });
    return response.data;
  },

  getPaymentHistory: async () => {
    const response = await api.get('/payments/history');
    return response.data;
  },

  getSubscriptionInfo: async () => {
    const response = await api.get('/payments/subscription-info');
    return response.data;
  },
};

export const aiAPI = {
  chat: async (message: string, sessionId: string) => {
    const response = await api.post('/ai/chat', { message, sessionId });
    return response.data;
  },

  getTemplateRecommendations: async (userProfile: {
    industry?: string;
    businessType?: string;
    features?: string[];
  }) => {
    const response = await api.post('/ai/recommend-templates', userProfile);
    return response.data;
  },

  analyzeContent: async (content: string) => {
    const response = await api.post('/ai/analyze-content', { content });
    return response.data;
  },
};

export const adminAPI = {
  getFlags: async (status = 'pending', page = 1, limit = 20) => {
    const response = await api.get(`/admin/flags?status=${status}&page=${page}&limit=${limit}`);
    return response.data;
  },

  reviewFlag: async (flagId: string, action: string, reviewNotes?: string) => {
    const response = await api.put(`/admin/flags/${flagId}/review`, { action, reviewNotes });
    return response.data;
  },

  createFlag: async (flagData: {
    websiteId: string;
    userId: string;
    flagType: string;
    flaggedContent: string;
    severity?: string;
  }) => {
    const response = await api.post('/admin/flags', flagData);
    return response.data;
  },

  scanWebsite: async (websiteId: string) => {
    const response = await api.post(`/admin/scan-website/${websiteId}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },
};

export default api;
