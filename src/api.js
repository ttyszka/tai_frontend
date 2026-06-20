import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true // KLUCZOWE: Zezwala na automatyczne wysyłanie ciasteczek HttpOnly
});

export default api;