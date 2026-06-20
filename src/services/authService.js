import api from '../api';

export const authService = {
  login: async (email, haslo) => {
    const response = await api.post('/auth/login', { email, haslo });
    return response.data; // zwraca np. { message: "...", user: { id: 1, email: "..." } }
  },
  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },
  register: async (email, haslo) => {
    // Usunęliśmy przekazywanie roli – backend sam przypisze 'klient'
    const response = await api.post('/auth/register', { email, haslo });
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data; // Zwróci { user: { id, email, rola } }
  }
  
};