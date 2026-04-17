import axios from 'axios';

const API_KEY = import.meta.env.VITE_FIXER_API_KEY;
const BASE_URL = 'https://data.fixer.io/api'; // Try HTTPS to avoid Mixed Content error

export const getExchangeRates = async (base = 'EUR') => {
  // Try Fixer API first if key is available
  if (API_KEY) {
    try {
      const response = await axios.get(`${BASE_URL}/latest`, {
        params: {
          access_key: API_KEY,
          base: base
        }
      });
      if (response.data.success) {
        return response.data.rates;
      }
      console.error("Fixer API error:", response.data.error);
    } catch (error) {
      console.error("Fixer API Network Error, trying fallback:", error);
    }
  }

  // Fallback to Frankfurter API (Free, HTTPS, No Key required for EUR base)
  try {
    const fallbackResponse = await axios.get(`https://api.frankfurter.app/latest?from=${base}`);
    return fallbackResponse.data.rates;
  } catch (fallbackError) {
    console.error("Fallback API also failed:", fallbackError);
    return null;
  }
};
