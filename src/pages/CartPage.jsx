import React from 'react';

import { Box, Container, Typography, Button, Card, CardContent, Divider, Stack, IconButton } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import RemoveIcon from '@mui/icons-material/Remove';

import { useCart } from '../context/CartContext';


function CartPage({ onNavigate }) {

  // Dodajemy 'updateQuantity' z naszego nowego kontekstu bazodanowego

  const { cart, updateQuantity, removeFromCart, placeOrder, clearCart, cartTotal } = useCart();


  const dostawa = cartTotal > 500 || cartTotal === 0 ? 0 : 50;

  const doZaplaty = cartTotal + dostawa;


  const handleCheckout = () => {

    alert('Zamówienie zostało złożone! Dane trafiły do sekcji Zamówienia.');

    placeOrder();

    if (onNavigate) onNavigate('zamowienia');

  };


  if (cart.length === 0) {

    return (

      <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>

        <Typography variant="h1" sx={{ fontSize: 70, mb: 2 }}>🛒</Typography>

        <Typography variant="h4" fontWeight="bold" gutterBottom>

          Twój koszyk jest pusty

        </Typography>

        <Typography variant="body1" color="text.secondary" mb={4}>

          Nie dodałeś jeszcze żadnych świeżych owoców do swojego zamówienia.

        </Typography>

        <Button

          variant="contained"

          onClick={() => onNavigate('katalog')}

          sx={{ borderRadius: 4, px: 4, py: 1.2, textTransform: 'none', fontWeight: 'bold' }}

        >

          ← Wróć do katalogu

        </Button>

      </Container>

    );

  }


  return (

    <Container maxWidth="lg" sx={{ py: 6 }}>

      <Typography variant="h4" fontWeight="bold" mb={4} color="primary">

        Twój Koszyk 🛒

      </Typography>


      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>

       

        {/* LEWA STRONA: LISTA PRODUKTÓW */}

        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>

          {cart.map((item) => (

            <Card key={item.id} sx={{ borderRadius: 4, boxShadow: '0 2px 12px rgba(0,0,0,0.04)', overflow: 'hidden' }}>

              <Box sx={{ display: 'flex', alignItems: 'center', p: 2, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>

                <img

                  src={item.foto}

                  alt={item.nazwa}

                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 12 }}

                />

               

                <Box sx={{ flexGrow: 1, textAlign: { xs: 'center', sm: 'left' } }}>

                  <Typography variant="h6" fontWeight="bold">{item.nazwa}</Typography>

                  <Typography variant="body2" color="text.secondary">Jednostka: {item.jednostka}</Typography>

                </Box>


                <Stack direction="row" spacing={3} alignItems="center" sx={{ width: { xs: '100%', sm: 'auto' }, justifyContent: 'space-between' }}>

                 

                  {/* Profesjonalny selektor ilości oparty o bazę danych */}

                  <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f5f5f5', borderRadius: 3, p: 0.5 }}>

                    <IconButton

                      size="small"

                      onClick={() => updateQuantity(item.id, item.quantity - 1)}

                    >

                      <RemoveIcon fontSize="small" />

                    </IconButton>

                    <Typography sx={{ mx: 1.5, fontWeight: 'bold', minWidth: 20, textAlign: 'center' }}>

                      {item.quantity}

                    </Typography>

                    <IconButton

                      size="small"

                      onClick={() => updateQuantity(item.id, item.quantity + 1)}

                    >

                      <AddIcon fontSize="small" />

                    </IconButton>

                  </Box>


                  <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', lg: 'block' } }}>

                    x {item.cena.toFixed(2)} zł

                  </Typography>


                  <Typography variant="h6" fontWeight="bold" color="secondary.main" sx={{ minWidth: 90, textAlign: 'right' }}>

                    {(item.cena * item.quantity).toFixed(2)} zł

                  </Typography>

                 

                  <Button

                    color="error"

                    size="small"

                    onClick={() => removeFromCart(item.id)}

                    sx={{ textTransform: 'none', fontWeight: 'bold' }}

                  >

                    Usuń

                  </Button>

                </Stack>

              </Box>

            </Card>

          ))}


          <Button

            variant="text"

            color="error"

            onClick={clearCart}

            sx={{ alignSelf: 'flex-start', mt: 1, textTransform: 'none', fontWeight: 'bold' }}

          >

            Wyczyść cały koszyk

          </Button>

        </Box>


        {/* PRAWA STRONA: PODSUMOWANIE PŁATNOŚCI */}

        <Box sx={{ width: { xs: '100%', md: 360 } }}>

          <Card sx={{ borderRadius: 5, p: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', backgroundColor: 'rgba(254, 252, 244, 0.6)', border: '1px solid #e1e3d5' }}>

            <CardContent sx={{ p: 0 }}>

              <Typography variant="h5" fontWeight="bold" mb={3}>

                Podsumowanie

              </Typography>

             

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>

                <Typography color="text.secondary">Wartość produktów:</Typography>

                <Typography fontWeight="bold">{cartTotal.toFixed(2)} zł</Typography>

              </Box>


              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>

                <Typography color="text.secondary">Dostawa hurtowa:</Typography>

                <Typography fontWeight="bold">

                  {dostawa === 0 ? 'Darmowa' : `${dostawa.toFixed(2)} zł`}

                </Typography>

              </Box>

             

              {dostawa > 0 && (

                <Typography variant="caption" color="text.secondary" display="block" mb={2}>

                  Darmowa dostawa od 500,00 zł! Brakuje Ci jeszcze {(500 - cartTotal).toFixed(2)} zł.

                </Typography>

              )}


              <Divider sx={{ my: 2 }} />


              <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>

                <Typography variant="h6" fontWeight="bold">Do zapłaty:</Typography>

                <Typography variant="h5" fontWeight="black" color="primary.main">

                  {doZaplaty.toFixed(2)} zł

                </Typography>

              </Box>


              <Button

                variant="contained"

                color="primary"

                fullWidth

                size="large"

                onClick={handleCheckout}

                sx={{ borderRadius: 4, py: 1.5, fontWeight: 'bold', textTransform: 'none' }}

              >

                Złóż zamówienie hurtowe →

              </Button>

            </CardContent>

          </Card>

        </Box>


      </Box>

    </Container>

  );

}


export default CartPage;