// src/pages/ProfilePage.jsx
import React from 'react';
import { Container, Typography, Box, Card, CardContent, TextField, Button, Grid, Avatar, Alert, Snackbar, CircularProgress } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import SaveIcon from '@mui/icons-material/Save';
import LogoutIcon from '@mui/icons-material/Logout'; // <-- Dodany import ikony wylogowania
// Importujemy nasz świeży hook
import { useProfile } from '../hooks/useProfile';

function ProfilePage() {
  // Cały stan i logika schowane za jedną linijką kodu!
  const {
    profileData,
    loading,
    sukcesAlert,
    setSukcesAlert,
    errorAlert,
    setErrorAlert,
    handleChange,
    handleSubmit,
    handleLogout // <-- Dodane wyciągnięcie funkcji wylogowania z hooka
  } = useProfile();

  if (loading) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }} color="text.secondary">Pobieranie profilu kontrahenta...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      
      {/* Sekcja górna z przyciskiem wylogowania po prawej stronie */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Button
          variant="outlined"
          color="error"
          size="small"
          startIcon={<LogoutIcon />}
          onClick={handleLogout} // <-- Wywołanie funkcji niszczącej ciasteczko
          sx={{ borderRadius: 3, textTransform: 'none', fontWeight: 'bold' }}
        >
          Wyloguj się
        </Button>
      </Box>
      
      <Box display="flex" alignItems="center" gap={3} mb={4} justifyContent="center">
        <Avatar sx={{ width: 60, height: 60, backgroundColor: 'primary.main', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <BusinessIcon sx={{ fontSize: 30 }} />
        </Avatar>
        <Typography variant="h4" fontWeight="bold" color="text.primary">
          Profil Kontrahenta Hurtowego
        </Typography>
      </Box>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          
          {/* SEKCJA 1: DANE REJESTROWE FIRMY */}
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 6, boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #e1e3d5' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight="bold" mb={2} color="primary">
                  1. Dane Rejestrowe (do faktury)
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Pełna nazwa firmy / JDG"
                      name="nazwa_firmy"
                      fullWidth
                      required
                      size="small"
                      value={profileData.nazwa_firmy}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="NIP"
                      name="nip"
                      fullWidth
                      required
                      size="small"
                      value={profileData.nip}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      label="REGON (opcjonalnie)"
                      name="regon"
                      fullWidth
                      size="small"
                      value={profileData.regon}
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* SEKCJA 2: ADRES DOSTAWY */}
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 6, boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #e1e3d5' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight="bold" mb={2} color="primary">
                  2. Adres Magazynu / Dostawy
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Ulica i numer"
                      name="ulica"
                      fullWidth
                      required
                      size="small"
                      value={profileData.ulica}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      label="Kod"
                      name="kod"
                      fullWidth
                      required
                      size="small"
                      value={profileData.kod}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={8}>
                    <TextField
                      label="Miasto"
                      name="miasto"
                      fullWidth
                      required
                      size="small"
                      value={profileData.miasto}
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* SEKCJA 3: KONTAKT */}
          <Grid item xs={12}>
            <Card sx={{ borderRadius: 6, boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #e1e3d5' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" fontWeight="bold" mb={2} color="primary">
                  3. Osoba dedykowana do odbioru dostaw
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Imię i nazwisko koordynatora"
                      name="imie"
                      fullWidth
                      required
                      size="small"
                      value={profileData.imie}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Adres E-mail"
                      name="mail"
                      type="email"
                      fullWidth
                      required
                      size="small"
                      value={profileData.mail}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Telefon kontaktowy"
                      name="telefon"
                      fullWidth
                      required
                      size="small"
                      value={profileData.telefon}
                      onChange={handleChange}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} display="flex" justifyContent="center" mt={1}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              startIcon={<SaveIcon />}
              sx={{ borderRadius: 4, px: 6, py: 1.2, textTransform: 'none', fontWeight: 'bold' }}
            >
              Zapisz dane profilu
            </Button>
          </Grid>

        </Grid>
      </form>

      {/* Powiadomienia (Toast) */}
      <Snackbar open={sukcesAlert} autoHideDuration={4000} onClose={() => setSukcesAlert(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" sx={{ width: '100%', borderRadius: 3, fontWeight: 'medium' }}>
          Dane firmy zostały zapisane w bazie MySQL! 💾
        </Alert>
      </Snackbar>

      <Snackbar open={!!errorAlert} autoHideDuration={5000} onClose={() => setErrorAlert('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="error" sx={{ width: '100%', borderRadius: 3 }}>
          {errorAlert}
        </Alert>
      </Snackbar>

    </Container>
  );
}

export default ProfilePage;