import { GoogleGenAI } from "@google/genai";

let genAI = null;

const getAI = () => {
  if (!genAI) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (!apiKey || typeof apiKey !== 'string' || apiKey.trim() === "" || apiKey === "undefined" || apiKey === "null") {
      console.warn("VITE_GEMINI_API_KEY is missing, empty, or invalid. AI features will be disabled. Please set VITE_GEMINI_API_KEY in your .env.local file.");
      return null;
    }
    
    try {
      genAI = new GoogleGenAI({ apiKey: apiKey.trim() });
    } catch (error) {
      console.error("Failed to initialize GoogleGenAI with the provided key:", error.message);
      return null;
    }
  }
  return genAI;
};

// Helper function to call Gemini API via fetch
const callGeminiAPI = async (prompt) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error('VITE_GEMINI_API_KEY is not set');
    return null;
  }

  try {
    console.log('Calling Gemini API with key:', apiKey.substring(0, 10) + '...');
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error response:', response.status, errorData);
      return null;
    }

    const data = await response.json();
    console.log('Gemini API response:', data);
    
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      console.error('No text in Gemini response:', data);
      return null;
    }
    return text;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    return null;
  }
};

export const generateItinerary = async (destination, duration, interests) => {
  try {
    const prompt = `Generate a concise ${duration}-day travel itinerary for ${destination} with interests in ${interests}. 
      Return ONLY a valid JSON array of objects (no markdown, no code blocks, just pure JSON).
      Each day object MUST have:
      - day: number
      - title: string (short, max 50 chars)
      - activities: array of 3 short strings
      - dining: object with { breakfast: string, lunch: string, dinner: string } (short names only)`;

    const text = await callGeminiAPI(prompt);
    if (!text) {
      console.warn('Gemini API failed, using fallback itinerary');
      return getFallbackItinerary(destination, duration);
    }
    
    // Extract JSON from response (in case it includes markdown)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.warn('Could not extract JSON from response, using fallback');
      return getFallbackItinerary(destination, duration);
    }
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return getFallbackItinerary(destination, duration);
  }
};

// Fallback itinerary generator
const getFallbackItinerary = (destination, duration) => {
  const itinerary = [];
  const activities = [
    ['Explore local markets', 'Visit historical monuments', 'Try local cuisine'],
    ['Museum tour', 'Street food walk', 'Evening park stroll'],
    ['Adventure activity', 'Local workshop', 'Sunset viewing'],
  ];
  const dining = [
    { breakfast: 'Local cafe', lunch: 'Street food market', dinner: 'Traditional restaurant' },
    { breakfast: 'Hotel restaurant', lunch: 'Casual bistro', dinner: 'Fine dining' },
    { breakfast: 'Bakery & coffee', lunch: 'Local diner', dinner: 'Rooftop restaurant' },
  ];

  for (let i = 1; i <= parseInt(duration); i++) {
    itinerary.push({
      day: i,
      title: `Day ${i} in ${destination}`,
      activities: activities[(i - 1) % activities.length],
      dining: dining[(i - 1) % dining.length],
    });
  }
  return itinerary;
};

export const getDestinationSuggestions = async (preferences) => {
  try {
    const prompt = `Suggest 5 travel destinations based on these preferences: ${preferences}.
      Return ONLY a valid JSON array of objects (no markdown, no code blocks, just pure JSON).
      Each object MUST have:
      - name: string
      - country: string
      - description: string (max 100 chars)
      - highlights: array of 3 strings
      - bestTime: string`;

    const text = await callGeminiAPI(prompt);
    if (!text) {
      console.warn('Gemini API failed, using fallback destinations');
      return getFallbackDestinations();
    }
    
    // Extract JSON from response (in case it includes markdown)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.warn('Could not extract JSON from response, using fallback');
      return getFallbackDestinations();
    }
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Error getting destination suggestions:", error);
    return getFallbackDestinations();
  }
};

// Fallback destinations
const getFallbackDestinations = () => {
  return [
    {
      name: 'Paris',
      country: 'France',
      description: 'City of love with iconic landmarks and world-class cuisine',
      highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise'],
      bestTime: 'April to June'
    },
    {
      name: 'Tokyo',
      country: 'Japan',
      description: 'Modern metropolis blending ancient tradition with cutting-edge technology',
      highlights: ['Mount Fuji', 'Senso-ji Temple', 'Shibuya Crossing'],
      bestTime: 'March to April'
    },
    {
      name: 'Barcelona',
      country: 'Spain',
      description: 'Vibrant coastal city famous for Gaudi architecture and beaches',
      highlights: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter'],
      bestTime: 'May to June'
    },
    {
      name: 'New York',
      country: 'USA',
      description: 'The city that never sleeps with world-famous attractions and culture',
      highlights: ['Statue of Liberty', 'Broadway Shows', 'Central Park'],
      bestTime: 'May to September'
    },
    {
      name: 'Bali',
      country: 'Indonesia',
      description: 'Tropical paradise with beaches, temples, and lush rice paddies',
      highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Kuta Beach'],
      bestTime: 'April to October'
    }
  ];
};
