import apiClient from './client';

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
};

export const eventAPI = {
  getAll: (params) => apiClient.get('/events', { params }),
  getById: (id) => apiClient.get(`/events/${id}`),
  getAvailability: (id) => apiClient.get(`/events/${id}/availability`),
  create: (data) => apiClient.post('/events', data),
  update: (id, data) => apiClient.put(`/events/${id}`, data),
  delete: (id) => apiClient.delete(`/events/${id}`),
};

export const registrationAPI = {
  register: (eventId) => apiClient.post('/registrations', { eventId }),
  cancel: (eventId) => apiClient.delete(`/registrations/${eventId}`),
  getUserEvents: () => apiClient.get('/registrations/user/events'),
  checkRegistration: (eventId) => apiClient.get(`/registrations/${eventId}/check`),
};
