import api from '../api';

export const cartService = {
  // GET /api/cart
  async fetchCart() {
    const response = await api.get('/cart');
    return response.data.cart.map(item => ({
      ...item,
      cena: Number(item.cena),
      quantity: Number(item.quantity)
    }));
  },

  // POST /api/cart/add
  async addItem(produktId, ilosc = 1) {
    const response = await api.post('/cart/add', { produktId, ilosc });
    return response.data;
  },

  // PUT /api/cart/update
  async updateQuantity(produktId, ilosc) {
    const response = await api.put('/cart/update', { produktId, ilosc });
    return response.data;
  },

  // DELETE /api/cart/remove/:produktId
  async removeItem(produktId) {
    const response = await api.delete(`/cart/remove/${produktId}`);
    return response.data;
  },
  async clearFullCart() {
  const response = await api.delete('/cart/clear'); // Zakładam taką ścieżkę na backendzie
  return response.data;
}
};