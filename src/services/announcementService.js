import api from './api';

export const announcementService = {
  // Get active announcements (Public)
  getAnnouncements: async () => {
    const response = await api.get('/announcements');
    return response.data;
  },

  // Get all announcements (Admin)
  getAllAnnouncementsAdmin: async () => {
    const response = await api.get('/announcements/admin/all');
    return response.data;
  },

  // Get single announcement
  getAnnouncement: async (id) => {
    const response = await api.get(`/announcements/${id}`);
    return response.data;
  },

  // Create announcement (Admin)
  createAnnouncement: async (data) => {
    const response = await api.post('/announcements', data);
    return response.data;
  },

  // Update announcement (Admin)
  updateAnnouncement: async (id, data) => {
    const response = await api.put(`/announcements/${id}`, data);
    return response.data;
  },

  // Delete announcement (Admin)
  deleteAnnouncement: async (id) => {
    const response = await api.delete(`/announcements/${id}`);
    return response.data;
  }
};

export default announcementService;
