import api from './api';

export const speakerService = {
  // Get all active speakers (Public)
  getSpeakers: async () => {
    const response = await api.get('/speakers');
    return response.data;
  },

  // Get all speakers including inactive (Admin)
  getAllSpeakersAdmin: async () => {
    const response = await api.get('/speakers/admin/all');
    return response.data;
  },

  // Get single speaker
  getSpeaker: async (id) => {
    const response = await api.get(`/speakers/${id}`);
    return response.data;
  },

  // Create speaker (Admin)
  createSpeaker: async (speakerData) => {
    const response = await api.post('/speakers', speakerData);
    return response.data;
  },

  // Update speaker (Admin)
  updateSpeaker: async (id, speakerData) => {
    const response = await api.put(`/speakers/${id}`, speakerData);
    return response.data;
  },

  // Delete speaker (Admin)
  deleteSpeaker: async (id) => {
    const response = await api.delete(`/speakers/${id}`);
    return response.data;
  }
};

export default speakerService;
