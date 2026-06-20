import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Stack, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import backgroundImage from '../assets/background.jpg';

function LoginPage({ onSwitchToRegister, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [haslo, setHaslo] = useState('');
  const { login, error, clearError } = useAuth(); // Wyciągamy funkcję z naszego Contextu

  const handleLogin = async (e) => {
    e.preventDefault();
    clearError(); // Czyszczenie błędów przed próbą logowania
    try {
      const loggedUser = await login(email, haslo);
      if (onLoginSuccess) onLoginSuccess(); 
    } catch (err) {
      console.error("Logowanie nieudane");
    }
  };

  return (
    <Box sx={{
      height: '100vh', width: '100vw',
      backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center',
      display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
      '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.2)' }
    }}>
      <Card sx={{ maxWidth: 400, width: '90%', zIndex: 1, borderRadius: 4, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255, 255, 255, 0.3)', boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)' }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={3} component="form" onSubmit={handleLogin}>
            <Box textAlign="center">
              <Typography variant="h4" component="h1" fontWeight="bold" color="primary" gutterBottom>FrutiHurt 🍎</Typography>
              <Typography variant="body2" color="text.secondary">Panel zamówień hurtowni owoców</Typography>
            </Box>

            {error && <Alert severity="error">{error}</Alert>} {/* Wyświetlanie błędu z backendu! */}

            <TextField label="Adres e-mail" variant="outlined" fullWidth type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <TextField label="Hasło" variant="outlined" fullWidth type="password" value={haslo} onChange={(e) => setHaslo(e.target.value)} required />
            
            <Button type="submit" variant="contained" color="primary" size="large" fullWidth>Zaloguj się</Button>
            <Button variant="text" color="secondary" onClick={onSwitchToRegister}>
            Nie masz konta? Zarejestruj się
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

export default LoginPage;