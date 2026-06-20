import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Box, CircularProgress } from '@mui/material';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // Możesz tu wstawić spinner lub inny wskaźnik ładowania
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }
  if (!user) {
    // Nie zalogowany użytkownik, przekierowanie do logowania
    return <Navigate to="/login" replace />;
  } 
  if (allowedRoles && !allowedRoles.includes(user.rola)) {
    // Zalogowany, ale brak odpowiedniej roli (np. klient wchodzi do panelu pracownika)
    return <Navigate to="/katalog" replace />;
  }

  return children;
};