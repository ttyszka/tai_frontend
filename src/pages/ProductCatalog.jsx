import React from 'react';

import { Box, Container, Typography, Card, CardMedia, CardContent, CardActions, Button, IconButton, TextField, MenuItem, Select, FormControl, InputLabel, Stack, CircularProgress } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import RemoveIcon from '@mui/icons-material/Remove';

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import { useCart } from '../context/CartContext';

import { useProductCatalog } from '../hooks/useProductCatalog'; // <-- Nasz nowy hook logiki


function ProductCatalog() {

  const { addToCart } = useCart();

 

  // Wyciągamy czystą logikę z hooka

  const {

    filteredProducts,

    categories,

    loading,

    error,

    quantities,

    search,

    setSearch,

    category,

    setCategory,

    sortBy,

    setSortBy,

    handleQuantityChange,

    resetQuantity

  } = useProductCatalog();


  const handleAddToCart = (product) => {

    const quantity = quantities[product.id] || 1;

    addToCart(product.id, quantity);

    resetQuantity(product.id); // Resetujemy licznik w polu tekstowym po dodaniu

  };


  if (loading) {

    return (

      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">

        <CircularProgress color="primary" />

      </Box>

    );

  }


  if (error) {

    return (

      <Box textAlign="center" py={8}>

        <Typography variant="h6" color="error">{error}</Typography>

      </Box>

    );

  }


  return (

    <Container maxWidth="xl" sx={{ py: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>

     

      <Box mb={4} textAlign="center" width="100%">

        <Typography variant="h3" component="h1" fontWeight="bold" color="primary" gutterBottom>

          Katalog Produktów 🍉

        </Typography>

      </Box>


      {/* PANEL KONTROLNY */}

      <Card sx={{

        p: 2,

        mb: 5,

        width: '100%',

        maxWidth: '1200px',

        borderRadius: 5,

        boxShadow: '0 2px 12px rgba(0,0,0,0.03)',

        border: '1px solid #e1e3d5',

        backgroundColor: '#ffffff'

      }}>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center" width="100%">

         

          <TextField

            label="Szukaj owoców..."

            variant="outlined"

            size="small"

            fullWidth

            value={search}

            onChange={(e) => setSearch(e.target.value)}

          />


          <FormControl size="small" sx={{ minWidth: 200, width: { xs: '100%', md: 'auto' } }}>

            <InputLabel id="category-label">Kategoria</InputLabel>

            <Select

              labelId="category-label"

              value={category}

              label="Kategoria"

              onChange={(e) => setCategory(e.target.value)}

            >

              <MenuItem value="all">Wszystkie kategorie</MenuItem>

              {categories.map((cat) => (

                <MenuItem key={cat} value={cat}>

                  {/* Robimy pierwszą literę wielką dla estetyki (np. krajowe -> Krajowe) */}

                  {cat.charAt(0).toUpperCase() + cat.slice(1)}

                </MenuItem>

             ))}

            </Select>

          </FormControl>


          <FormControl size="small" sx={{ minWidth: 200, width: { xs: '100%', md: 'auto' } }}>

            <InputLabel id="sort-label">Sortowanie ceny</InputLabel>

            <Select

              labelId="sort-label"

              value={sortBy}

              label="Sortowanie ceny"

              onChange={(e) => setSortBy(e.target.value)}

            >

              <MenuItem value="none">Domyślnie</MenuItem>

              <MenuItem value="price-asc">Cena: od najniższej</MenuItem>

              <MenuItem value="price-desc">Cena: od najwyższej</MenuItem>

            </Select>

          </FormControl>


        </Stack>

      </Card>


      {/* Komunikat o braku wyników */}

      {filteredProducts.length === 0 ? (

        <Box sx={{ textAlign: 'center', py: 8 }}>

          <Typography variant="h6" color="text.secondary">

            Brak owoców spełniających wybrane kryteria. 🔍

          </Typography>

        </Box>

      ) : (

        <Box sx={{

          display: 'flex',

          flexWrap: 'wrap',

          gap: 4,

          justifyContent: 'center',

          width: '100%',

          maxWidth: '1200px'

        }}>

          {filteredProducts.map((product) => {

            const currentQty = quantities[product.id] || 1;


            return (

              <Card key={product.id} sx={{

                width: '100%',

                minWidth: 280,

                maxWidth: 340,

                display: 'flex',

                flexDirection: 'column',

                borderRadius: 6,

                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',

                transition: 'transform 0.2s, box-shadow 0.2s',

                backgroundColor: '#ffffff',

                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }

              }}>

                <CardMedia

                  component="img"

                  height="220"

                  image={product.foto}

                  alt={product.nazwa}

                  sx={{ objectFit: 'cover' }}

                />

               

                <CardContent sx={{ flexGrow: 1, pb: 1, textAlign: 'center' }}>

                  <Typography variant="h5" component="h2" fontWeight="bold" gutterBottom sx={{ color: '#2c3e50' }}>

                    {product.nazwa}

                  </Typography>

                  <Typography variant="body2" color="text.secondary" gutterBottom>

                    Jednostka: <b>{product.jednostka}</b>

                  </Typography>

                  <Typography variant="body2" color={product.dostepno > 50 ? "success.main" : "warning.main"} fontWeight="medium" mb={2}>

                    Na stanie: {product.dostepno} szt.

                  </Typography>

                  <Typography variant="h4" color="primary.main" fontWeight="bold" sx={{ mt: 1 }}>

                    {product.cena.toFixed(2)} zł

                  </Typography>

                </CardContent>


                <CardActions sx={{ p: 3, pt: 0, flexDirection: 'column', gap: 2, alignItems: 'center' }}>

                  <Box display="flex" alignItems="center" width="100%" justifyContent="center">

                    <IconButton size="small" onClick={() => handleQuantityChange(product.id, -1)} color="primary">

                      <RemoveIcon />

                    </IconButton>

                    <TextField

                      value={currentQty}

                      size="small"

                      variant="outlined"

                      inputProps={{ readOnly: true, style: { textAlign: 'center', fontWeight: 'bold' } }}

                      sx={{ width: '60px', mx: 1, '& .MuiOutlinedInput-root': { borderRadius: 4 } }}

                    />

                    <IconButton size="small" onClick={() => handleQuantityChange(product.id, 1)} color="primary">

                      <AddIcon />

                    </IconButton>

                  </Box>


                  <Button

                    variant="contained"

                    color="primary"

                    fullWidth

                    startIcon={<ShoppingCartIcon />}

                    onClick={() => handleAddToCart(product)}

                    sx={{ borderRadius: 4, py: 1.2, textTransform: 'none', fontWeight: 'bold' }}

                  >

                    Dodaj do koszyka

                  </Button>

                </CardActions>

              </Card>

            );

          })}

        </Box>

      )}

    </Container>

  );

}


export default ProductCatalog; 