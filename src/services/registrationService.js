import api from './api';

export const registrationService = {
  // Submit registration
  submitRegistration: async (formData) => {
    const response = await api.post('/registrations', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Get current user's registration
  getMyRegistration: async () => {
    const response = await api.get('/registrations/me');
    return response.data;
  },

  // Get all registrations (Admin)
  getAllRegistrations: async (params = {}) => {
    const response = await api.get('/registrations', { params });
    return response.data;
  },

  // Get single registration (Admin)
  getRegistration: async (id) => {
    const response = await api.get(`/registrations/${id}`);
    return response.data;
  },

  // Update registration status (Admin)
  updateStatus: async (id, status, adminNotes = '') => {
    const response = await api.patch(`/registrations/${id}/status`, {
      status,
      adminNotes
    });
    return response.data;
  }
};

export default registrationService;
