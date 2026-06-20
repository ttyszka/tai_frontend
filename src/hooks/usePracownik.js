// src/hooks/usePracownik.js
import { useState, useEffect } from 'react';
import { pracownikService } from '../services/pracownikService';

export const usePracownik = () => {
  const [klienci, setKlienci] = useState([]);
  const [loadingKlienci, setLoadingKlienci] = useState(true);
  const [errorKlienci, setErrorKlienci] = useState('');

  const [wybranyKlient, setWybranyKlient] = useState(null);
  const [zamowieniaKlienta, setZamowieniaKlienta] = useState([]);
  const [dostepneStatusy, setDostepneStatusy] = useState([]); 
  const [loadingZamowienia, setLoadingZamowienia] = useState(false);

  const [produkty, setProdukty] = useState([]);
  const [loadingProdukty, setLoadingProdukty] = useState(false);
  const [errorProdukty, setErrorProdukty] = useState(null);

  // 🔥 NOWE STANY: DLA STATYSTYK
  const [statystyki, setStatystyki] = useState({
    dzisiejszyObrot: 0,
    aktywneZamowienia: 0,
    nowiKlienci: 0,
    wykresObrot: [],
    wykresProdukty: [],
    wykresKlienci: []
  });
  const [loadingStatystyki, setLoadingStatystyki] = useState(false);

  useEffect(() => {
    const pobierzDaneStartowe = async () => {
      try {
        setLoadingKlienci(true);
        const [daneKlienci, daneStatusy] = await Promise.all([
          pracownikService.fetchAllKontrahenci(),
          pracownikService.fetchDostepneStatusy() 
        ]);
        setKlienci(daneKlienci);
        setDostepneStatusy(daneStatusy); 
      } catch (err) {
        console.error("Błąd pobierania danych startowych:", err);
        setErrorKlienci("Nie udało się załadować listy kontrahentów lub statusów z bazy.");
      } finally {
        setLoadingKlienci(false);
      }
    };
    pobierzDaneStartowe();
  }, []);

  //Pobieranie statystyk
  const pobierzStatystyki = async (dni = 7) => {
    setLoadingStatystyki(true);
    try {
      const dane = await pracownikService.fetchStatystyki(dni);
      setStatystyki(dane);
    } catch (err) {
      console.error("Błąd pobierania statystyk:", err);
    } finally {
      setLoadingStatystyki(false);
    }
  };

  const pobierzZamowieniaKlienta = async (klient) => {
    setWybranyKlient(klient);
    setLoadingZamowienia(true);
    try {
      const dane = await pracownikService.fetchZamowieniaKlienta(klient.id);
      setZamowieniaKlienta(dane);
    } catch (err) {
      console.error("Błąd pobierania zamówień klienta:", err);
      setZamowieniaKlienta([]);
    } finally {
      setLoadingZamowienia(false);
    }
  };

  const zmienStatusZamowienia = async (zamowienieId, nowyStatus) => {
    try {
      await pracownikService.updateStatusZamowienia(zamowienieId, nowyStatus);
      setZamowieniaKlienta(prevZamowienia => 
        prevZamowienia.map(z => z.id === zamowienieId ? { ...z, status: nowyStatus } : z)
      );
    } catch (err) {
      console.error("Błąd podczas zmiany statusu zamówienia:", err);
      alert("Nie udało się zmienić statusu zamówienia.");
    }
  };

  const pobierzProdukty = async () => {
    setLoadingProdukty(true);
    try {
      const dane = await pracownikService.fetchAllProdukty();
      setProdukty(dane);
      setErrorProdukty(null);
    } catch (err) {
      console.error("Błąd podczas pobierania produktów:", err);
      setErrorProdukty("Nie udało się pobrać asortymentu hurtowni.");
    } finally {
      setLoadingProdukty(false);
    }
  };

  const zmienWidocznoscProduktu = async (id, czyWidoczny) => {
    const nowyStanInt = czyWidoczny ? 1 : 0;
    try {
      await pracownikService.updateVisibility(id, nowyStanInt);
      setProdukty(prev => prev.map(p => p.id === id ? { ...p, dostepny: nowyStanInt } : p));
    } catch (err) {
      console.error(err);
      alert("Nie udało się zaktualizować widoczności produktu.");
    }
  };

  const zmienIloscProduktu = async (id, nowaIlosc) => {
    try {
      await pracownikService.updateStock(id, nowaIlosc);
      setProdukty(prev => prev.map(p => p.id === id ? { ...p, dostepno: parseInt(nowaIlosc) } : p));
    } catch (err) {
      console.error(err);
      alert("Nie udało się zapisać zmian w stanie magazynowym.");
    }
  };

  return {
    klienci, loadingKlienci, errorKlienci,
    wybranyKlient, zamowieniaKlienta, dostepneStatusy, loadingZamowienia,
    pobierzZamowieniaKlienta, setWybranyKlient, zmienStatusZamowienia,
    produkty, loadingProdukty, errorProdukty, pobierzProdukty,
    zmienWidocznoscProduktu, zmienIloscProduktu,
    // 🔥 WYEKSPORTOWANE STATYSTYKI
    statystyki, loadingStatystyki, pobierzStatystyki
  };
};