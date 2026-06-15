import api from './api';

export const paymentService = {
  createPayment: (orderId) => api.post(`/payments/create/${orderId}`),
  verifyPayment: (data) => api.post('/payments/verify', data),
};
