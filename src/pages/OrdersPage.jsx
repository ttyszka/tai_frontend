import React from 'react';
import { Container, Typography, Box, Card, CardContent, Divider, Stack, Chip } from '@mui/material';
import { useCart } from '../context/CartContext';

function OrdersPage({ onNavigate }) {
  const { orders } = useCart();

  if (!orders || orders.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h1" sx={{ fontSize: 70, mb: 2 }}>📦</Typography>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Brak historii zamówień
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Nie złożyłeś jeszcze żadnego zamówienia hurtowego w naszym systemie.
        </Typography>
      </Container>
    );
  }

  // Funkcja pomocnicza do kolorowania statusów płatności
  const getPaymentChipColor = (status) => {
    if (status === 'oplacone') return 'success';
    if (status === 'odrzucone') return 'error';
    return 'warning';
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" fontWeight="bold" mb={4} color="primary">
        Historia Twoich Zamówień 📦
      </Typography>

      <Stack spacing={3}>
        {orders.map((order) => (
          <Card key={order.id} sx={{ borderRadius: 5, boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #e1e3d5', overflow: 'hidden' }}>
            {/* Nagłówek zamówienia */}
            <Box sx={{ p: 3, backgroundColor: 'rgba(254, 252, 244, 0.6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight="bold">Zamówienie #{order.id}</Typography>
                <Typography variant="body2" color="text.secondary">Złożone: {order.data || 'Brak daty'}</Typography>
              </Box>
              
              <Stack direction="row" spacing={1}>
                {/* Status zamówienia hurtowego */}
                <Chip 
                  label={`Logistyka: ${order.status}`} 
                  color="primary" 
                  variant="outlined"
                  sx={{ fontWeight: 'bold', borderRadius: 3, backgroundColor: '#ffffff' }} 
                />
                
                {/* Status Płatności (NOWOŚĆ z bazy danych) */}
                {order.status_platnosci && (
                  <Chip 
                    label={order.status_platnosci === 'oplacone' ? 'Opłacone' : 'Oczekuje na wpłatę'} 
                    color={getPaymentChipColor(order.status_platnosci)}
                    sx={{ fontWeight: 'bold', borderRadius: 3, color: '#ffffff' }} 
                  />
                )}
              </Stack>
            </Box>
            
            <Divider />

            {/* Zawartość zamówienia */}
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle2" color="text.secondary" mb={2}>Zakupione produkty:</Typography>
              <Stack spacing={1.5} mb={3}>
                {/* Zabezpieczenie Clean Code: jeśli order.produkty nie istnieje, mapujemy pustą tablicę */}
                {(order.produkty || []).map((prod) => (
                  <Box key={prod.id || Math.random()} display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body1">
                      🍏 <b>{prod.nazwa || 'Produkt nieznany'}</b> — {prod.quantity || 0} szt. ({prod.jednostka || 'kg'})
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {(Number(prod.cena || 0) * Number(prod.quantity || 0)).toFixed(2)} zł
                    </Typography>
                  </Box>
                ))}
                
                {(!order.produkty || order.produkty.length === 0) && (
                  <Typography variant="body2" color="text.secondary" italic>
                    Brak szczegółów pozycji dla tego zamówienia.
                  </Typography>
                )}
              </Stack>

              <Divider sx={{ my: 2, borderStyle: 'dashed' }} />

              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h6" fontWeight="bold">Suma całkowita (z dostawą):</Typography>
                <Typography variant="h5" fontWeight="black" color="primary.main">
                  {Number(order.razem || 0).toFixed(2)} zł
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}

export default OrdersPage;