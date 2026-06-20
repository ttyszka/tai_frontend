import { useState, useEffect } from 'react';
import { productApi } from '../services/productApi';

export function useProductCatalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantities, setQuantities] = useState({});

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('none');

  // Pobieranie danych z bazy przy montowaniu komponentu
  useEffect(() => {
    // Pobieramy produkty i kategorie równolegle za pomocą Promise.all
    Promise.all([
      productApi.getProducts(),
      productApi.getCategories()
    ])
      .then(([productsData, categoriesData]) => {
        const cleanProducts = productsData.map(p => ({ ...p, cena: Number(p.cena) }));
        setProducts(cleanProducts);
        setCategories(categoriesData); // <-- Zapisujemy kategorie z bazy
        setLoading(false);
      })
      .catch(err => {
        console.error('Błąd w hooku useProductCatalog:', err);
        setError('Nie udało się załadować danych oferty.');
        setLoading(false);
      });
  }, []);

  // Zarządzanie ilością zamawianego owocu (np. +1 skrzynka, -1 skrzynka)
  const handleQuantityChange = (productId, amount) => {
    setQuantities(prev => {
      const currentQty = prev[productId] || 1;
      const newQty = Math.max(1, currentQty + amount);
      return { ...prev, [productId]: newQty };
    });
  };

  const resetQuantity = (productId) => {
    setQuantities(prev => ({ ...prev, [productId]: 1 }));
  };

  // Logika filtrowania i sortowania "w locie"
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.nazwa.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'all' || product.kategoria === category;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.cena - b.cena;
      if (sortBy === 'price-desc') return b.cena - a.cena;
      return 0;
    });

  return {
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
  };
}