import api from '../api';

export const orderService = {
  // GET /api/orders - Pobieranie historii zamówień
  async fetchOrders() {
    const response = await api.get('/orders/moje');
    return response.data.orders;
  },

async createOrder(cartItems) {
    const response = await api.post('/orders', { koszyk: cartItems });
    console.log(response.data)
    return response.data;
  },

  // POST /api/orders/:id/pay - Symulacja płatności
  async payOrder(orderId, success = true) {
    const response = await api.post(`/orders/${orderId}/pay`, { success });
    return response.data;
  }
};