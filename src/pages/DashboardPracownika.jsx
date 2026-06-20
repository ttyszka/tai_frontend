import React, { useEffect } from 'react';
import { 
  Container, Typography, Box, Tabs, Tab, Button, Card, CardContent, Grid, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress, Alert,
  Switch, TextField, Select, MenuItem 
} from '@mui/material';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import PeopleIcon from '@mui/icons-material/People';
import InventoryIcon from '@mui/icons-material/Inventory';
import BarChartIcon from '@mui/icons-material/BarChart';
import LogoutIcon from '@mui/icons-material/Logout';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useAuth } from '../context/AuthContext';
import { usePracownik } from '../hooks/usePracownik';

function DashboardPracownika() {
  const { user, logout } = useAuth(); 
  const [activeTab, React_useState_activeTab] = React.useState(0);
  const [dni, setDni] = React.useState(7); // Stan dla zakresu statystyk

  const { 
    klienci, loadingKlienci, errorKlienci,
    wybranyKlient, zamowieniaKlienta, loadingZamowienia,
    pobierzZamowieniaKlienta, setWybranyKlient, zmienStatusZamowienia,
    dostepneStatusy,
    produkty, loadingProdukty, errorProdukty, pobierzProdukty,
    zmienWidocznoscProduktu, zmienIloscProduktu,
    // Nowe dane statystyczne z hooka:
    statystyki, loadingStatystyki, pobierzStatystyki
  } = usePracownik();

  useEffect(() => {
    if (activeTab === 1) pobierzProdukty();
    if (activeTab === 2) pobierzStatystyki(dni);
  }, [activeTab, dni]);

  const handleTabChange = (event, newValue) => {
    React_useState_activeTab(newValue);
  };

  const handleZmienIloscLokalnie = (id) => {
    const inputVal = document.getElementById(`input-stan-${id}`).value;
    zmienIloscProduktu(id, inputVal);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, position: 'relative' }}>
      
      {/*PRZYCISK WYLOGOWANIA */}
      <Button
        variant="outlined"
        color="error"
        startIcon={<LogoutIcon />}
        onClick={logout}
        sx={{ 
          position: 'absolute', 
          top: 32, 
          right: 24, 
          borderRadius: 3, 
          textTransform: 'none', 
          fontWeight: 'bold',
          '@media (max-width: 600px)': {
            minWidth: 'auto',
            px: 1.5,
            '& .MuiButton-startIcon': { margin: 0 },
            'span': { display: 'none' } 
          }
        }}
      >
        <span>Wyloguj się</span>
      </Button>

      {/* GÓRNY PASEK: Powitanie */}
      <Box display="flex" alignItems="center" gap={1.5} mb={6} sx={{ pr: { xs: 8, sm: 20 } }}>
        <AdminPanelSettingsIcon color="primary" sx={{ fontSize: 40 }} />
        <Box>
          <Typography variant="h4" fontWeight="bold">Panel Pracownika</Typography>
          <Typography variant="body2" color="text.secondary">
            Zalogowany jako: <strong>{user?.email || 'Pracownik'}</strong> (Rola: pracownik)
          </Typography>
        </Box>
      </Box>

      {/* ZAKŁADKI NAWIGACYJNE */}
      <Paper sx={{ borderRadius: 4, mt: 0, mb: 6, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange} 
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab icon={<PeopleIcon />} label="Klienci" iconPosition="start" sx={{ fontWeight: 'bold', textTransform: 'none' }} />
          <Tab icon={<InventoryIcon />} label="Dostępność produktów" iconPosition="start" sx={{ fontWeight: 'bold', textTransform: 'none' }} />
          <Tab icon={<BarChartIcon />} label="Statystyki hurtowni" iconPosition="start" sx={{ fontWeight: 'bold', textTransform: 'none' }} />
        </Tabs>
      </Paper>

      {/* ZAWARTOŚĆ ZAKŁADEK */}
      <Box sx={{ mt: 2 }}>
        
        {/* ZAKŁADKA 1: PRZEGLĄD KONT KLIENTÓW */}
        {activeTab === 0 && (
          <Card sx={{ borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="bold" mb={2}>👥 Przegląd kont kontrahentów hurtowych</Typography>
              <Typography color="text.secondary" mb={3}>
                Lista zarejestrowanych firm zweryfikowanych w systemie. <strong>Kliknij na dowolnego klienta, aby zobaczyć jego zamówienia.</strong>
              </Typography>
              
              {loadingKlienci ? (
                <Box display="flex" justifyContent="center" my={4}>
                  <CircularProgress />
                </Box>
              ) : errorKlienci ? (
                <Alert severity="error" sx={{ borderRadius: 3 }}>{errorKlienci}</Alert>
              ) : klienci.length === 0 ? (
                <Alert severity="info" sx={{ borderRadius: 3 }}>Brak zarejestrowanych kontrahentów w bazie danych.</Alert>
              ) : (
                <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid #e1e3d5' }}>
                  <Table>
                    <TableHead sx={{ backgroundColor: '#fcfdf7' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Nazwa Firmy</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>NIP</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Osoba Kontaktowa</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Telefon</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>E-mail</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {klienci.map((klient) => (
                        <TableRow 
                          key={klient.id} 
                          hover
                          onClick={() => pobierzZamowieniaKlienta(klient)}
                          sx={{ 
                            cursor: 'pointer',
                            backgroundColor: wybranyKlient?.id === klient.id ? '#f4f7fe' : 'inherit',
                            transition: 'background-color 0.2s'
                          }}
                        >
                          <TableCell>{klient.id}</TableCell>
                          <TableCell sx={{ fontWeight: 'medium' }}>{klient.nazwa_firmy || 'Nie podano'}</TableCell>
                          <TableCell>{klient.nip}</TableCell>
                          <TableCell>{klient.imie || '—'}</TableCell>
                          <TableCell>{klient.telefon || '—'}</TableCell>
                          <TableCell>{klient.mail || klient.email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* DETALE ZAMÓWIEŃ KLIENTA */}
              {wybranyKlient && (
                <Box sx={{ mt: 5, pt: 4, borderTop: '2px dashed #e1e3d5' }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      🛍️ Historia zamówień dla: {wybranyKlient.nazwa_firmy || wybranyKlient.email}
                    </Typography>
                    <Button 
                      variant="text" 
                      color="secondary" 
                      onClick={() => setWybranyKlient(null)}
                      sx={{ textTransform: 'none', fontWeight: 'bold' }}
                    >
                      Ukryj zamówienia
                    </Button>
                  </Box>

                  {loadingZamowienia ? (
                    <Box display="flex" justifyContent="center" my={3}>
                      <CircularProgress size={30} />
                    </Box>
                  ) : zamowieniaKlienta.length === 0 ? (
                    <Alert severity="info" sx={{ borderRadius: 3 }}>
                      Ten kontrahent nie złożył jeszcze żadnego zamówienia w naszym systemie.
                    </Alert>
                  ) : (
                    <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid #e1e3d5' }}>
                      <Table size="small">
                        <TableHead sx={{ backgroundColor: '#f9f9f9' }}>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>ID Zamówienia</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Data Złożenia</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Wartość Brutto</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Status realizacji</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {zamowieniaKlienta.map((zamowienie) => (
                            <TableRow key={zamowienie.id} hover>
                              <TableCell sx={{ fontWeight: 'bold' }}>#{zamowienie.id}</TableCell>
                              <TableCell>
                                {new Date(zamowienie.data_zlozenia).toLocaleString('pl-PL', {
                                  year: 'numeric',
                                  month: '2-digit',
                                  day: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </TableCell>
                              <TableCell sx={{ fontWeight: 'medium', color: '#2e7d32' }}>
                                {Number(zamowienie.razem).toFixed(2)} zł
                              </TableCell>
                              <TableCell>
                                <Select
                                  value={zamowienie.status}
                                  onChange={(e) => zmienStatusZamowienia(zamowienie.id, e.target.value)}
                                  size="small"
                                  sx={{
                                    fontWeight: 'bold',
                                    borderRadius: 3,
                                    fontSize: '0.85rem',
                                    height: '32px',
                                    backgroundColor: 
                                      zamowienie.status === 'nowe' ? '#e3f2fd' :
                                      zamowienie.status === 'w realizacji' ? '#fff3e0' :
                                      zamowienie.status === 'wyslane' ? '#e8f5e9' : '#ffebee',
                                    color: 
                                      zamowienie.status === 'nowe' ? '#0d47a1' :
                                      zamowienie.status === 'w realizacji' ? '#e65100' :
                                      zamowienie.status === 'wyslane' ? '#1b5e20' : '#c62828',
                                    '& .MuiSelect-select': { py: 0.5 },
                                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' }
                                  }}
                                >
                                  {dostepneStatusy.map((status) => (
                                    <MenuItem 
                                      key={status} 
                                      value={status} 
                                      sx={{ 
                                        fontWeight: 'bold',
                                        color: 
                                          status === 'nowe' ? '#0d47a1' :
                                          status === 'w realizacji' ? '#e65100' :
                                          status === 'wyslane' ? '#1b5e20' : '#c62828'
                                      }}
                                    >
                                      {status}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Box>
              )}

            </CardContent>
          </Card>
        )}

        {/* ZAKŁADKA 2: ZMIANA DOSTĘPNOŚCI PRODUKTÓW */}
        {activeTab === 1 && (
          <Card sx={{ borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="bold" mb={2}>📦 Zarządzanie asortymentem i magazynem</Typography>
              <Typography color="text.secondary" mb={3}>
                Modyfikuj stany magazynowe w bazie danych oraz określaj, które owoce i warzywa są widoczne dla zalogowanych kontrahentów.
              </Typography>

              {loadingProdukty ? (
                <Box display="flex" justifyContent="center" py={4}><CircularProgress /></Box>
              ) : errorProdukty ? (
                <Alert severity="error" sx={{ borderRadius: 3 }}>{errorProdukty}</Alert>
              ) : produkty.length === 0 ? (
                <Alert severity="info" sx={{ borderRadius: 3 }}>Brak produktów w bazie danych hurtowni.</Alert>
              ) : (
                <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid #e1e3d5' }}>
                  <Table>
                    <TableHead sx={{ backgroundColor: '#fcfdf7' }}>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', width: '70px' }}>ID</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Produkt</TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>Cena bazowa</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '220px' }}>Stan magazynowy</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', textAlign: 'center', width: '160px' }}>Status w sklepie</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {produkty.map((product) => (
                        <TableRow key={product.id} hover>
                          <TableCell>#{product.id}</TableCell>
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1.5}>
                              {product.foto && (
                                <img src={product.foto} alt={product.nazwa} style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} />
                              )}
                              <Box>
                                <Typography variant="body2" fontWeight="bold">{product.nazwa}</Typography>
                                <Typography variant="caption" color="text.disabled">{product.jednostka || 'szt.'}</Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ fontWeight: 'medium' }}>{Number(product.cena).toFixed(2)} zł</TableCell>
                          
                          {/* Komponent edycji stanu magazynowego */}
                          <TableCell>
                            <Box display="flex" alignItems="center" gap={1}>
                              <TextField
                                type="number"
                                size="small"
                                defaultValue={product.dostepno}
                                id={`input-stan-${product.id}`}
                                inputProps={{ min: 0, style: { fontWeight: 'bold', textAlign: 'center' } }}
                                sx={{ width: '85px', '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                              />
                              <Button 
                                variant="contained" 
                                size="small"
                                color="success"
                                onClick={() => handleZmienIloscLokalnie(product.id)}
                                sx={{ textTransform: 'none', borderRadius: 2, height: '32px', fontWeight: 'bold' }}
                              >
                                Zapisz
                              </Button>
                            </Box>
                          </TableCell>

                          {/* Przełącznik widoczności (dostepny) */}
                          <TableCell sx={{ textAlign: 'center' }}>
                            <Box display="flex" flexDirection="column" alignItems="center">
                              <Switch
                                checked={product.dostepny === 1}
                                onChange={(e) => zmienWidocznoscProduktu(product.id, e.target.checked)}
                                color="primary"
                              />
                              <Typography variant="caption" fontWeight="bold" color={product.dostepny === 1 ? 'success.main' : 'error.main'}>
                                {product.dostepny === 1 ? 'Widoczny' : 'Ukryty'}
                              </Typography>
                            </Box>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        )}

{/* ZAKŁADKA 3: STATYSTYKI Z RECHARTS */}
        {activeTab === 2 && (
          <Box>
            <Box mb={3} display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h6" fontWeight="bold">Dane sprzedażowe</Typography>
              <Select value={dni} onChange={(e) => setDni(e.target.value)} size="small" sx={{ borderRadius: 2 }}>
                <MenuItem value={7}>Ostatnie 7 dni</MenuItem>
                <MenuItem value={30}>Ostatnie 30 dni</MenuItem>
              </Select>
            </Box>

            <Grid container spacing={3} mb={3}>
              <Grid item xs={12} sm={4}>
                <Paper sx={{ p: 3, borderRadius: 4, textAlign: 'center' }}>
                    {/* Zmieniona etykieta */}
                    <Typography variant="subtitle2">Obrót (wybrany okres)</Typography>
                    <Typography variant="h4" fontWeight="bold" color="primary">
                      {loadingStatystyki ? '...' : `${statystyki?.sumaOkres || 0} zł`}
                    </Typography>
                </Paper>
              </Grid>
              {/* Dodaj tutaj pozostałe karty */}
            </Grid>
            
            <Card sx={{ borderRadius: 4, height: 400, p: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={statystyki?.wykresObrot || []}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="data" />
                      <YAxis />
                      <Tooltip />
                      {/* Zmieniono dataKey na "suma" zgodnie z backendem */}
                      <Line type="monotone" dataKey="suma" stroke="#8884d8" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </Box>
        )}
      </Box>
    </Container>
  );
}

export default DashboardPracownika;