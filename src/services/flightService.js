import axios from 'axios';
import { getIATA } from '../utils/iata';

const API_KEY = import.meta.env.VITE_AVIATIONSTACK_API_KEY;
const BASE_URL = 'https://api.aviationstack.com/v1';

const getFallbackFlights = (origin, destination) => {
  const airlines = ['SkyLink Airways', 'Global Connect', 'Oceanic Air', 'Vista Jet', 'Horizon Air'];
  return Array.from({ length: 5 }).map((_, i) => ({
    id: `FL-${Math.random().toString(36).substr(2, 9)}`,
    from: origin.toUpperCase(),
    to: destination.toUpperCase(),
    price: Math.floor(Math.random() * 800) + 300,
    airline: airlines[i % airlines.length],
    status: 'scheduled',
    departureTime: new Date(Date.now() + (i + 1) * 3600000).toISOString(),
    arrivalTime: new Date(Date.now() + (i + 3) * 3600000).toISOString()
  }));
};

export const searchFlights = async (origin, destination) => {
  const originIATA = getIATA(origin);
  const destIATA = getIATA(destination);

  if (!API_KEY) {
    console.warn("Aviationstack API key is missing. Using fallback data.");
    return getFallbackFlights(originIATA, destIATA);
  }

  try {
    const response = await axios.get(`${BASE_URL}/flights`, {
      params: {
        access_key: API_KEY,
        dep_iata: originIATA,
        arr_iata: destIATA,
        limit: 10
      }
    });

    if (response.data && response.data.data && response.data.data.length > 0) {
      return response.data.data.map(flight => ({
        id: flight.flight.number || `FL-${Math.random().toString(36).substr(2, 5)}`,
        from: flight.departure.iata || originIATA,
        to: flight.arrival.iata || destIATA,
        price: Math.floor(Math.random() * 500) + 200,
        airline: flight.airline.name || 'Unknown Airline',
        status: flight.flight_status || 'scheduled',
        departureTime: flight.departure.scheduled,
        arrivalTime: flight.arrival.scheduled
      }));
    }
    
    // Fallback if API returns empty data
    return getFallbackFlights(originIATA, destIATA);
  } catch (error) {
    console.error("Error fetching flights from Aviationstack:", error);
    return getFallbackFlights(originIATA, destIATA);
  }
};
