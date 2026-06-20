import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#476500', // Głęboka zieleń – idealna dla hurtowni owoców
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#e28743', // Ciepły pomarańczowy akcent nawiązujący do cytrusów
    },
    background: {
      default: '#fefcf4', // Delikatne, ciepłe tło w stylu Material 3
      paper: '#ffffff',
    },
  },
  shape: {
    borderRadius: 16, // Mocniejsze zaokrąglenia zgodne z Material 3 (karty, okna modalne)
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 100, // W pełni zaokrąglone przyciski (znaki rozpoznawcze MD3)
          textTransform: 'none', // Wyłączenie wymuszonych wielkich liter
          fontWeight: 600,
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: '1px solid #e1e3d5', // Subtelne obramowanie zamiast ciężkich cieni
        },
      },
    },
  },
});

export default theme;