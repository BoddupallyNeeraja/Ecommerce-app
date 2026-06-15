import api from './api';

export const cartService = {
  getCart: () => api.get('/cart'),
  addItem: (data) => api.post('/cart/add', data),
  updateItem: (itemId, quantity) => api.put(`/cart/items/${itemId}`, null, { params: { quantity } }),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
};
