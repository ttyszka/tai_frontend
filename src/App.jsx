import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext'; 
import { CartProvider } from './context/CartContext';
import AppRoutes from './routes/AppRoutes';
import { CircularProgress, Box } from '@mui/material'; 

// 1. Tworzymy komponent wewnętrzny, który ma już dostęp do kontekstu autoryzacji
function AppContent() {
  const { loading } = useAuth();

  // Jeśli aplikacja wciąż sprawdza ciasteczko w tle po F5
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Dopiero gdy loading = false, renderujemy bezpiecznie nasze trasy
  return <AppRoutes />;
}

// 2. Główny komponent konfiguruje tylko providery i router
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppContent /> {/* <-- Tutaj wstawiamy nasz zabezpieczony komponent */}
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;