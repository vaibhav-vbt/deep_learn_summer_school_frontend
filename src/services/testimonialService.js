import api from './api';

export const testimonialService = {
  // Get active testimonials (Public)
  getTestimonials: async () => {
    const response = await api.get('/testimonials');
    return response.data;
  },

  // Get all testimonials (Admin)
  getAllTestimonials: async () => {
    const response = await api.get('/testimonials/admin');
    return response.data;
  },

  // Create testimonial (Admin)
  createTestimonial: async (data) => {
    const response = await api.post('/testimonials', data);
    return response.data;
  },

  // Update testimonial (Admin)
  updateTestimonial: async (id, data) => {
    const response = await api.put(`/testimonials/${id}`, data);
    return response.data;
  },

  // Delete testimonial (Admin)
  deleteTestimonial: async (id) => {
    const response = await api.delete(`/testimonials/${id}`);
    return response.data;
  }
};

export default testimonialService;
