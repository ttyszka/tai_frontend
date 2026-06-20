import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import ClientHome from '../pages/ClientHome';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProductCatalog from '../pages/ProductCatalog';
import CartPage from '../pages/CartPage';
import OrdersPage from '../pages/OrdersPage';
import ProfilePage from '../pages/ProfilePage';
import MainLayout from '../components/MainLayout';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import DashboardPracownika from '../pages/DashboardPracownika';

import { Box } from '@mui/material';

// nie renderuje nic, tylko natychmiast przerzuca dalej na podstawie roli
function KontoSygnalizator() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  // Pracownik leci na swój dashboard, a klient na swój profil
  if (user.rola === 'pracownik') {
    return <Navigate to="/panel-pracownika" replace />;
  }

  return <Navigate to="/profil" replace />;
}

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>

      {/* publizne(Dostępne dla każdego bez logowania)  */}

      
      {/* Strona główna */}
      <Route path="/" element={
        <MainLayout>
          <ClientHome onNavigate={(target) => navigate(`/${target}`)} />
        </MainLayout>
      } />
      
      {/* Katalog produktów */}
      <Route path="/katalog" element={
        <MainLayout>
          <ProductCatalog />
        </MainLayout>
      } />
      
      {/* Logowanie */}
      <Route path="/login" element={
        <LoginPage 
          onSwitchToRegister={() => navigate('/register')} 
          onLoginSuccess={() => navigate('/')} 
        />
      } />
      
      {/* Rejestracja */}
      <Route path="/register" element={
        <RegisterPage onSwitchToLogin={() => navigate('/login')} />
      } />

      
      {/* wymaga zalogowania */}
      
      
      {/* Dynamiczny rozdzielacz ruchu - przycisk "Moje konto" w menu ma prowadzić tutaj */}
      <Route path="/konto" element={
        <ProtectedRoute>
          <KontoSygnalizator />
        </ProtectedRoute>
      } />

      {/* Profil użytkownika / Dane firmy - tylko dla klientów */}
      <Route path="/profil" element={
        <ProtectedRoute allowedRoles={['klient']}>
          <MainLayout>
            <ProfilePage />
          </MainLayout>
        </ProtectedRoute>
      } />

      {/*Panel pracownika - tylko dla osób z rolą 'pracownik' */}
      <Route path="/panel-pracownika" element={
        <ProtectedRoute allowedRoles={['pracownik']}>
          <MainLayout>
            <DashboardPracownika />
          </MainLayout>
        </ProtectedRoute>
      } />

      {/* Koszyk zakupowy - tylko dla klientów */}
      <Route path="/koszyk" element={
        <ProtectedRoute allowedRoles={['klient']}>
          <MainLayout>
            <CartPage onNavigate={(target) => navigate(`/${target}`)} />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      {/* Historia zamówień - tylko dla klientów */}
      <Route path="/zamowienia" element={
        <ProtectedRoute allowedRoles={['klient']}>
          <MainLayout>
            <OrdersPage onNavigate={(target) => navigate(`/${target}`)} />
          </MainLayout>
        </ProtectedRoute>
      } />

      {/* Fallback dla nieznanych adresów */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;