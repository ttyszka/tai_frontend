// src/hooks/useProfile.js
import { useState, useEffect } from 'react';
import { profilService } from '../services/profilService';
import { authService } from '../services/authService';
import { useNavigate } from 'react-router-dom';
// 🔥 1. Importujemy hook autoryzacji, aby móc zresetować stan użytkownika w aplikacji
import { useAuth } from '../context/AuthContext'; 

export const useProfile = () => {
  const navigate = useNavigate();
  // 🔥 2. Wyciągamy funkcję logout (lub setUser) z Twojego kontekstu autoryzacji
  // Zależnie od tego, jak nazwałeś to w AuthContext – jeśli funkcja nazywa się tam np. 'logout', 
  // zmień nazwę zmiennej poniżej (np. jako authLogout), aby nie kolidowała z lokalnym handleLogout.
  const { logout: clearAuthContext } = useAuth(); 

  const [profileData, setProfileData] = useState({
    nazwa_firmy: '',
    nip: '',
    regon: '',
    ulica: '',
    kod: '',
    miasto: '',
    imie: '',
    mail: '',
    telefon: ''
  });

  const [loading, setLoading] = useState(true);
  const [sukcesAlert, setSukcesAlert] = useState(false);
  const [errorAlert, setErrorAlert] = useState('');

  useEffect(() => {
    const loadBackendData = async () => {
      try {
        const data = await profilService.fetchProfil();
        
        const sanitizedData = {};
        Object.keys(data).forEach(key => {
          sanitizedData[key] = data[key] === null ? '' : data[key];
        });
        
        setProfileData(sanitizedData);
      } catch (error) {
        console.error("Błąd ładowania profilu z bazy:", error);
        
        // 🔥 3. KLUCZOWA ZMIANA: Jeśli serwer zwrócił błąd autoryzacji (401 / Brak sesji)
        if (error.response?.status === 401 || error.status === 401) {
          clearAuthContext(); // Czyścimy stan 'user' w Contextie
          navigate('/login', { replace: true }); // Wyrzucamy na stronę logowania
          return;
        }

        setErrorAlert('Nie udało się pobrać profilu z serwera.');
      } finally {
        setLoading(false);
      }
    };

    loadBackendData();
  }, [navigate, clearAuthContext]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await profilService.updateProfil(profileData);
      setSukcesAlert(true);
    } catch (error) {
      console.error("Błąd zapisu profilu w bazie:", error);
      setErrorAlert('Wystąpił problem podczas zapisywania danych w bazie.');
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Błąd podczas wylogowywania na backendzie:", error);
    } finally {
      // 🔥 4. Przy ręcznym wylogowaniu również czyścimy stan globalny i kierujemy na /login zamiast /
      clearAuthContext();
      navigate('/login', { replace: true });
    }
  };

  return {
    profileData,
    loading,
    sukcesAlert,
    setSukcesAlert,
    errorAlert,
    setErrorAlert,
    handleChange,
    handleSubmit,
    handleLogout
  };
};