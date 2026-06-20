import api from '../api';

export const profilService = {
    // GET /api/profil
    async fetchProfil() {
        const response = await api.get('/profil');
        return response.data;
    },

    // PUT /api/profil/update
    async updateProfil(profilData) {
        const response = await api.put('/profil', profilData);
        return response.data;
    }
};

