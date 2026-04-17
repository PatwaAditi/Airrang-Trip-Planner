import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeather = async (city) => {
  if (!API_KEY) {
    console.warn("OpenWeather API key is missing.");
    return null;
  }
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      console.error(`Weather data not found for city: ${city}`);
    } else {
      console.error("Error fetching weather:", error.message);
    }
    return null;
  }
};

export const getForecast = async (city) => {
  if (!API_KEY) return null;
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric'
      }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      console.error(`Forecast data not found for city: ${city}`);
    } else {
      console.error("Error fetching forecast:", error.message);
    }
    return null;
  }
};
