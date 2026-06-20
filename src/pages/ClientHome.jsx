import React from 'react';
import { Box, Typography, Button, Container, Paper, Stack } from '@mui/material';
import backgroundImage from '../assets/background.jpg'; // Pierwsze tło
// Jeśli masz drugie tło, zaimportuj je jako backgroundImage2, chwilowo użyjemy filtra kolorów

function ClientHome({ onNavigate }) {
  return (
    <Box sx={{ backgroundColor: '#fefcf4', minHeight: '100vh' }}>
      
      {/* SEKCJA 1: Główny baner z owocami */}
      <Box sx={{
        height: '60vh',
        width: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.3)' }
      }}>
        <Stack spacing={3} alignItems="center" sx={{ zIndex: 1, color: '#ffffff', textAlign: 'center', px: 2 }}>
          <Typography variant="h2" fontWeight="bold" sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}>
            Świeże owoce prosto z sadu
          </Typography>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large"
            onClick={() => onNavigate('katalog')}
            sx={{ fontSize: '1.1rem', py: 1.5, px: 4 }}
          >
            Sprawdź nasze produkty
          </Button>
        </Stack>
      </Box>

      {/* SEKCJA 2: Historia tekstowa (czyste tło, bez przenoszenia) */}
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper elevation={0} sx={{ p: 4, textAlign: 'center', backgroundColor: 'transparent' }}>
          <Typography variant="h4" fontWeight="bold" color="primary" gutterBottom>
            Nasza Tradycja i Pasja
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.2rem', lineHeight: 1.8 }}>
            Od ponad trzech pokoleń dostarczamy najwyższej jakości owoce do lokalnych przedsiębiorców i marketów. 
            Współpracujemy wyłącznie ze sprawdzonymi, polskimi sadownikami, dbając o to, by każda skrzynka i każdy 
            karton trafiający do Państwa hurtowni był pełen witamin, soczystości i naturalnego smaku.
          </Typography>
        </Paper>
      </Container>

      {/* SEKCJA 3: Drugi ładny background o zdrowym odżywianiu */}
      <Box sx={{
        height: '45vh',
        width: '100%',
        backgroundImage: `url(${backgroundImage})`, // Tutaj możesz wstawić drugą grafikę
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        filter: 'hue-rotate(15deg)', // Lekka modyfikacja koloru tła, aby odróżnić sekcje
        '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(47, 101, 0, 0.4)' } // Zielonkawy filtr MD3
      }}>
        <Stack spacing={2} alignItems="center" sx={{ zIndex: 1, color: '#ffffff', textAlign: 'center', px: 2 }}>
          <Typography variant="h4" fontWeight="bold">
            Zdrowie ukryte w naturze
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: '600px', fontSize: '1.1rem' }}>
            Codzienna porcja świeżych owoców to klucz do witalności i zdrowia. Dowiedz się więcej o wartościach odżywczych naszych produktów.
          </Typography>
          <Button 
            variant="text" 
            sx={{ color: '#ffffff', textDecoration: 'underline', fontSize: '1.1rem', '&:hover': { textDecoration: 'underline', backgroundColor: 'rgba(255,255,255,0.1)' } }}
            onClick={() => onNavigate('o-nas')}
          >
            Dowiedz się więcej
          </Button>
        </Stack>
      </Box>

    </Box>
  );
}

export default ClientHome;