import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Tu trzymamy zalogowanego owocowego klienta/pracownika
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.getCurrentUser()
      .then(data => {
        setUser(data.user); // Jeśli ciasteczko było ważne, przywracamy użytkownika
      })
      .catch(() => {
        // Jeśli złapaliśmy błąd (401), backend sam wyczyścił ciasteczko, a my zostawiamy user jako null
        setUser(null);
      })
      .finally(() => {
        setLoading(false); // Kończymy sprawdzanie
      });
  }, []);

  const login = async (email, haslo) => {
    try {
      setError(null);
      const data = await authService.login(email, haslo);
      setUser(data.user); // Zapisujemy usera w stanie aplikacji
      return data.user;
    } catch (err) {
      setError(err.response?.data?.error || 'Błąd logowania');
      throw err;
    }
  };

const logout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.error('Błąd podczas wylogowania na serwerze', err);
    } finally {
      setUser(null); // Zawsze czyścimy stan aplikacji
    }
  };

  const clearError = () => setError(null); // <-- NOWOŚĆ: Czyszczenie stanu błędu

  return (
    <AuthContext.Provider value={{ user, error,loading, login, logout, clearError }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);