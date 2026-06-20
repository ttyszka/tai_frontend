import React from 'react';
import { AppBar, Toolbar, Typography, Button, Stack, Box, Badge } from '@mui/material';
import AppleIcon from '@mui/icons-material/Apple';
import { useCart } from '../context/CartContext';

function Navbar({ onNavigate }) {
  const { cartCount } = useCart(); // Wyciągamy łączną liczbę przedmiotów

  return (
    <AppBar position="sticky" sx={{backgroundColor: 'rgba(254, 252, 244, 0.95)', // Kolor tła z naszego motywu
        backdropFilter: 'blur(10px)', // Efekt rozmycia pod menu
        color: 'text.primary',
        boxShadow: 'none',
        borderBottom: '1px solid #e1e3d5',
        zIndex: 1100}}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        
        {/* LOGO */}
        <Box onClick={() => onNavigate('/')} sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: 1 }}>
          <AppleIcon color="primary" fontSize="large" />
          <Typography variant="h6" fontWeight="bold" color="primary">FrutiHurt</Typography>
        </Box>

        {/* NAWIGACJA */}
        <Stack direction="row" spacing={1}>
          <Button color="inherit" onClick={() => onNavigate('konto')}>Moje konto</Button>
          <Button color="inherit" onClick={() => onNavigate('katalog')}>Katalog</Button>
          
          {/* MODYFIKACJA PRZYCISKU KOSZYKA: Pakujemy tekst w Badge */}
          <Button color="inherit" onClick={() => onNavigate('koszyk')}>
            <Badge badgeContent={cartCount} color="error" sx={{ '& .MuiBadge-badge': { right: -10, top: 0 } }}>
              Koszyk
            </Badge>
          </Button>

          <Button color="inherit" onClick={() => onNavigate('zamowienia')}>Zamówienia</Button>
        </Stack>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;