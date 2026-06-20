import api from '../api';

export const productApi = {
    // Pobieranie wszystkich produktów dla klienta
    getProducts: async (filters = {}) => {
        const response = await api.get('/products', { params: filters });
        return response.data;
    },

    getCategories: async () => {
        const response = await api.get('/products/categories');
        return response.data;
    },
    // Pobieranie produktów dla pracownika
    getWorkerProducts: async () => {
        const response = await api.get('/products/panel');
        return response.data;
    },

    // Zmiana dostępności
    toggleAvailability: async (id, dostepny) => {
        const response = await api.patch(`/products/${id}/dostepnosc`, { dostepny });
        return response.data;
    }
};