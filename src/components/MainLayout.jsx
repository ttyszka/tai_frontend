import React from 'react';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../pages/Navbar';

function MainLayout({ children }) {
  const navigate = useNavigate();

  // Mapujemy nawigację z paska menu na adresy URL
  const handleNavigation = (target) => {
    navigate(`/${target === 'home' ? '' : target}`);
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onNavigate={handleNavigation} />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
    </Box>
  );
}

export default MainLayout;