import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Stack, Alert } from '@mui/material';
import { authService } from '../services/authService';
import backgroundImage from '../assets/background.jpg';

function RegisterPage({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [haslo, setHaslo] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      // Wysyłamy na sztywno rolę 'klient'
      await authService.register(email, haslo);
      setSuccess(true);
      setEmail('');
      setHaslo('');
    } catch (err) {
      setError(err.response?.data?.error || 'Błąd podczas rejestracji');
    }
  };

  return (
    <Box sx={{
      height: '100vh', width: '100%',
      backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center',
      display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden',
      '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.2)' }
    }}>
      <Card sx={{ maxWidth: 400, width: '90%', zIndex: 1, borderRadius: 4, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255, 255, 255, 0.3)', boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)' }}>
        <CardContent sx={{ p: 4 }}>
          <Stack spacing={3} component="form" onSubmit={handleRegister}>
            <Box textAlign="center">
              <Typography variant="h4" component="h1" fontWeight="bold" color="primary" gutterBottom>Załóż konto 🍎</Typography>
              <Typography variant="body2" color="text.secondary">Zarejestruj się jako klient hurtowni</Typography>
            </Box>

            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">Konto klienta utworzone! Możesz się teraz zalogować.</Alert>}

            <TextField label="Adres e-mail" variant="outlined" fullWidth type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <TextField label="Hasło" variant="outlined" fullWidth type="password" value={haslo} onChange={(e) => setHaslo(e.target.value)} required />
            
            <Button type="submit" variant="contained" color="primary" size="large" fullWidth>Zarejestruj się</Button>
            
            <Button variant="text" color="secondary" onClick={onSwitchToLogin}>
              Masz już konto? Zaloguj się
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

export default RegisterPage;