import axios from 'axios';

const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;
const BASE_URL = 'https://api.geoapify.com/v2';

// Mock data for development/fallback
const MOCK_HOTELS = [
  { hotelId: '1', name: 'Grand Plaza Hotel', address: 'City Center', distance: '0.5', rating: '4.5', price: 150 },
  { hotelId: '2', name: 'Sunset Resort', address: 'Beach Front', distance: '2.3', rating: '4.8', price: 200 },
  { hotelId: '3', name: 'Mountain View Inn', address: 'Hilltop Area', distance: '5.1', rating: '4.2', price: 120 },
  { hotelId: '4', name: 'Modern Downtown Hotel', address: 'Business District', distance: '1.2', rating: '4.6', price: 180 },
  { hotelId: '5', name: 'Luxury Palace', address: 'Premium Location', distance: '0.8', rating: '4.9', price: 250 },
  { hotelId: '6', name: 'Boutique Retreat', address: 'Quiet Area', distance: '3.5', rating: '4.4', price: 140 },
];

const MOCK_RESTAURANTS = [
  { id: '1', name: 'Italian Bistro', cuisine: 'Italian', address: 'Old Town', rating: '4.3', price: '$$' },
  { id: '2', name: 'Spice House', cuisine: 'Indian', address: 'Ethnic Quarter', rating: '4.6', price: '$$$' },
  { id: '3', name: 'Sakura Garden', cuisine: 'Japanese', address: 'Downtown', rating: '4.7', price: '$$$' },
  { id: '4', name: 'Fiesta Mexicana', cuisine: 'Mexican', address: 'Entertainment District', rating: '4.2', price: '$$' },
  { id: '5', name: 'Le Petit Café', cuisine: 'French', address: 'Riverside', rating: '4.8', price: '$$$' },
  { id: '6', name: 'Thai Orchid', cuisine: 'Thai', address: 'Market Street', rating: '4.4', price: '$$' },
  { id: '7', name: 'Burger Paradise', cuisine: 'American', address: 'Main Street', rating: '4.1', price: '$' },
  { id: '8', name: 'Mediterranean Grill', cuisine: 'Mediterranean', address: 'Harbor Front', rating: '4.5', price: '$$' }
];

export const getNearbyHotels = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing. Using mock data.");
    return MOCK_HOTELS;
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'accommodation.hotel',
        filter: `circle:${lon},${lat},5000`,
        bias: `proximity:${lon},${lat}`,
        limit: 20,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        hotelId: feature.properties.place_id,
        name: feature.properties.name || 'Unnamed Hotel',
        address: feature.properties.address_line2,
        distance: (feature.properties.distance / 1000).toFixed(1),
        rating: (Math.random() * 2 + 3).toFixed(1), // Geoapify doesn't always provide ratings
        lat: feature.properties.lat,
        lon: feature.properties.lon,
        isExternal: true
      }));
    }
    return MOCK_HOTELS;
  } catch (error) {
    console.error("Error fetching hotels from Geoapify:", error);
    return MOCK_HOTELS;
  }
};

export const getNearbyRestaurants = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing. Using mock data.");
    return MOCK_RESTAURANTS;
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'catering.restaurant',
        filter: `circle:${lon},${lat},5000`,
        bias: `proximity:${lon},${lat}`,
        limit: 20,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        id: feature.properties.place_id,
        name: feature.properties.name || 'Unnamed Restaurant',
        cuisine: feature.properties.categories[0].split('.').pop().replace('_', ' '),
        address: feature.properties.address_line2,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        price: '$'.repeat(Math.floor(Math.random() * 3) + 1),
        lat: feature.properties.lat,
        lon: feature.properties.lon
      }));
    }
    return MOCK_RESTAURANTS;
  } catch (error) {
    console.error("Error fetching restaurants from Geoapify:", error);
    return MOCK_RESTAURANTS;
  }
};

export const getGeocode = async (city) => {
  // Default coordinates for common cities (fallback)
  const DEFAULT_COORDS = {
    'paris': { lat: 48.8566, lon: 2.3522 },
    'london': { lat: 51.5074, lon: -0.1278 },
    'new york': { lat: 40.7128, lon: -74.0060 },
    'tokyo': { lat: 35.6762, lon: 139.6503 },
    'dubai': { lat: 25.2048, lon: 55.2708 },
    'delhi': { lat: 28.7041, lon: 77.1025 },
    'sydney': { lat: -33.8688, lon: 151.2093 },
    'amsterdam': { lat: 52.3676, lon: 4.9041 },
    'barcelona': { lat: 41.3874, lon: 2.1686 },
    'singapore': { lat: 1.3521, lon: 103.8198 }
  };

  if (!API_KEY) {
    const coords = DEFAULT_COORDS[city.toLowerCase()];
    if (coords) {
      return coords;
    }
    // Return a default coordinate if city not found in defaults
    return { lat: 40.7128, lon: -74.0060 };
  }

  try {
    const response = await axios.get(`https://api.geoapify.com/v1/geocode/search`, {
      params: {
        text: city,
        apiKey: API_KEY
      }
    });
    if (response.data.features && response.data.features.length > 0) {
      const { lat, lon } = response.data.features[0].properties;
      return { lat, lon };
    }
    const coords = DEFAULT_COORDS[city.toLowerCase()];
    return coords || null;
  } catch (error) {
    console.error("Geocoding error:", error);
    const coords = DEFAULT_COORDS[city.toLowerCase()];
    return coords || null;
  }
};

export const getNearbyLandmarks = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing.");
    return [];
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'tourism.attraction,tourism.sights,entertainment.culture',
        filter: `circle:${lon},${lat},10000`,
        bias: `proximity:${lon},${lat}`,
        limit: 10,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        id: feature.properties.place_id,
        name: feature.properties.name || 'Interesting Place',
        category: feature.properties.categories[0].split('.').pop().replace('_', ' '),
        address: feature.properties.address_line2,
        lat: feature.properties.lat,
        lon: feature.properties.lon
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching landmarks from Geoapify:", error);
    return [];
  }
};
