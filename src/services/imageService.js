import axios from 'axios';

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = 'https://api.unsplash.com';

export const getImages = async (query, count = 1) => {
  if (!API_KEY) {
    console.warn("Unsplash API key is missing.");
    return [];
  }
  try {
    const response = await axios.get(`${BASE_URL}/search/photos`, {
      params: {
        query,
        per_page: count,
        client_id: API_KEY
      }
    });
    return response.data.results.map(img => img.urls.regular);
  } catch (error) {
    if (error.response?.status === 403) {
      console.error("Unsplash API access forbidden (403). Check your API key or rate limits.");
    } else {
      console.error("Error fetching images from Unsplash:", error.message);
    }
    return [];
  }
};

export const getRandomImage = async (query) => {
  const images = await getImages(query, 1);
  return images[0] || `https://picsum.photos/seed/${query}/800/600`;
};
