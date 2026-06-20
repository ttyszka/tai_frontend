
import api from '../api';

export const pracownikService = {
 

  fetchAllKontrahenci: async () => {
    const response = await api.get('/pracownik/klienci'); 
    return response.data;
  },

  fetchZamowieniaKlienta: async (id) => {
    const response = await api.get(`/pracownik/klienci/${id}/zamowienia`);
    return response.data;
  },

  updateStatusZamowienia: async (id, status) => {
    const response = await api.patch(`/pracownik/zamowienia/${id}/status`, { status });
    return response.data;
  },

  fetchDostepneStatusy: async () => {
    const response = await api.get('/pracownik/zamowienia/statusy');
    return response.data;
  },

  fetchAllProdukty: async () => {
    const response = await api.get('/pracownik/produkty');
    return response.data;
  },

  updateVisibility: async (id, nowyStan) => {
    const response = await api.patch(`/pracownik/produkty/${id}/widocznosc`, { dostepny: nowyStan });
    return response.data;
  },

  updateStock: async (id, nowaIlosc) => {
    const response = await api.patch(`/pracownik/produkty/${id}/stan`, { dostepno: parseInt(nowaIlosc) });
    return response.data;
  },

  // Pobieranie statystyk z parametrem liczby dni
  fetchStatystyki: async (dni = 7) => {
    const response = await api.get(`/pracownik/statystyki?dni=${dni}`);
    return response.data;
  }
};