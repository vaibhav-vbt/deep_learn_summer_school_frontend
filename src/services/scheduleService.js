import api from './api';

export const scheduleService = {
  // Get active schedule (Public)
  getSchedule: async () => {
    const response = await api.get('/schedule');
    return response.data;
  },

  // Get all schedules (Admin)
  getAllSchedules: async () => {
    const response = await api.get('/schedule/admin');
    return response.data;
  },

  // Create schedule (Admin)
  createSchedule: async (data) => {
    const response = await api.post('/schedule', data);
    return response.data;
  },

  // Update schedule (Admin)
  updateSchedule: async (id, data) => {
    const response = await api.put(`/schedule/${id}`, data);
    return response.data;
  },

  // Delete schedule (Admin)
  deleteSchedule: async (id) => {
    const response = await api.delete(`/schedule/${id}`);
    return response.data;
  },

  // Add week to schedule (Admin)
  addWeek: async (scheduleId, weekData) => {
    const response = await api.post(`/schedule/${scheduleId}/weeks`, weekData);
    return response.data;
  },

  // Update week (Admin)
  updateWeek: async (scheduleId, weekIndex, weekData) => {
    const response = await api.put(`/schedule/${scheduleId}/weeks/${weekIndex}`, weekData);
    return response.data;
  },

  // Delete week (Admin)
  deleteWeek: async (scheduleId, weekIndex) => {
    const response = await api.delete(`/schedule/${scheduleId}/weeks/${weekIndex}`);
    return response.data;
  }
};

export default scheduleService;
