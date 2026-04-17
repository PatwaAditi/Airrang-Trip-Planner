import { createContext, useContext, useState, useEffect } from 'react';
import { getExchangeRates } from '../services/currencyService';

const CurrencyContext = createContext();

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem('airrang_currency');
    return saved || 'INR';
  });
  const [rates, setRates] = useState(null);

  useEffect(() => {
    localStorage.setItem('airrang_currency', currency);
  }, [currency]);

  useEffect(() => {
    const fetchRates = async () => {
      const newRates = await getExchangeRates('EUR'); // Fixer free tier base is EUR
      if (newRates) setRates(newRates);
    };
    fetchRates();
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, rates }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
