import React, { createContext, useContext, useState, useEffect } from 'react';

import { cartService } from '../services/cartService'; // <-- Import naszego serwisu API

import { orderService } from '../services/orderService';

import { useAuth } from './AuthContext'; // <-- Import autoryzacji


const CartContext = createContext();


export function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(false);

  const { user } = useAuth(); // Służy jako flaga: pobieraj dane tylko gdy zalogowany




  // Efekt synchronizacji koszyka z bazą danych MySQL przy logowaniu/wylogowaniu

  useEffect(() => {

    const loadCart = async () => {

      if (!user) {

        setCart([]); // Reset stanu koszyka po wylogowaniu

        setOrders([]);

        return;

      }

      try {

        setLoading(true);

        const [serverCart, serverOrders] = await Promise.all([

          cartService.fetchCart(),

          orderService.fetchOrders()

        ]);

        setCart(serverCart);

        setOrders(serverOrders);

      } catch (error) {

        console.error("Błąd podczas ładowania koszyka z bazy:", error);

      } finally {

        setLoading(false);

      }

    };


    loadCart();

  }, [user]);


  // Zapisuj zamówienia do pamięci przeglądarki (zostaje bez zmian na tę chwilę)

  useEffect(() => {

    localStorage.setItem('frutihurt_orders', JSON.stringify(orders));

  }, [orders]);


// --- AKCJE KOSZYKA ---

  const addToCart = async (productId, quantity = 1) => {

    if (!user) return;

    try {

      await cartService.addItem(productId, quantity);

      const updatedCart = await cartService.fetchCart();

      setCart(updatedCart);

    } catch (error) {

      console.error("Błąd addToCart:", error);

    }

  };


  // 2. NOWOŚĆ dla widoku koszyka: Bezpośrednia aktualizacja ilości (plus / minus)

  const updateQuantity = async (productId, newQuantity) => {

    try {

      await cartService.updateQuantity(productId, newQuantity);

      const updatedCart = await cartService.fetchCart();

      setCart(updatedCart);

    } catch (error) {

      console.error("Błąd updateQuantity:", error);

    }

  };


  // 3. Usuwanie konkretnego produktu z koszyka

  const removeFromCart = async (productId) => {

    try {

      await cartService.removeItem(productId);

      setCart((prevCart) => prevCart.filter(item => item.id !== productId));

    } catch (error) {

      console.error("Błąd removeFromCart:", error);

    }

  };


  // 4. Czyszczenie całego koszyka (przydatne przy anulowaniu lub po zamówieniu)

const clearCart = async () => {

  try {

    setLoading(true);

    // 1. Czyścimy koszyk na prawdziwym serwerze/bazie danych

    await cartService.clearFullCart();

   

    // 2. Dopiero po sukcesie czyścimy stan w React

    setCart([]);

  } catch (error) {

    console.error("Błąd podczas czyszczenia koszyka w bazie:", error);

    alert("Nie udało się wyczyścić koszyka na serwerze.");

  } finally {

    setLoading(false);

  }

};


// Wewnątrz CartContext.jsx zmodyfikuj Krok 1 w funkcji placeOrder:


const placeOrder = async () => {

  if (cart.length === 0) return;


  try {

    setLoading(true);

   

    // Formatujemy koszyk z frontendu do formatu, który przyjmuje Twój backend kontrolera

    const formattedCart = cart.map(item => ({

      produkt_id: item.id, // upewnij się, czy w Twoim stanie cart ID owocu to .id czy .produkt_id

      ilosc: item.quantity

    }));


    // 1. Tworzymy zamówienie na backendzie i PRZEKAZUJEMY sformatowany koszyk

    console.log("--- KROK 1: Wywołuję createOrder z danymi ---", formattedCart);

    const orderResponse = await orderService.createOrder(formattedCart);

   

    // Reszta kodu (Krok 2, Krok 3, Krok 4) zostaje DOKŁADNIE TAKA SAMA jak wcześniej...

    const newOrderId = orderResponse.orderId || orderResponse.zamowienieId;

    await orderService.payOrder(newOrderId, true);


    const updatedOrders = await orderService.fetchOrders();

    setOrders(updatedOrders);

    clearCart();


  } catch (error) {

    console.error("DOKŁADNY BŁĄD PODCZAS SKŁADANIA ZAMÓWIENIA:", error);

    alert("Wystąpił błąd podczas składania zamówienia.");

  } finally {

    setLoading(false);

  }

};



  // Gettery (Computed properties) – czyste obliczenia bez zbędnych stanów i efektów side-effect

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce((total, item) => total + (item.cena * item.quantity), 0);


  return (

    <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, cartCount, cartTotal, orders, placeOrder }}>

      {children}

    </CartContext.Provider>

  );

}


export function useCart() {

  return useContext(CartContext);

} 