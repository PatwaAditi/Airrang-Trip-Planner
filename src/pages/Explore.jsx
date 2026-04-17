import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Cloud, Wind, Droplets, Star, TrendingUp, Compass, Map as MapIcon, Briefcase, CheckCircle2 } from 'lucide-react';
import { getDestinationSuggestions } from '../services/aiService';
import { getWeather, getForecast } from '../services/weatherService';
import { getRandomImage } from '../services/imageService';
import { getNearbyLandmarks } from '../services/geoService';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for Leaflet default icon issue in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 10);
  }, [center, map]);
  return null;
}

export default function Explore() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [searchCity, setSearchCity] = useState('');
  const [mapCenter, setMapCenter] = useState([20, 0]); // Default center
  const [packingList, setPackingList] = useState([]);
  const [landmarks, setLandmarks] = useState([]);

  const getPackingSuggestions = (temp, description) => {
    const list = ['Passport', 'Travel Insurance', 'Power Adapter', 'First Aid Kit'];
    if (temp < 15) {
      list.push('Heavy Jacket', 'Gloves', 'Scarf', 'Thermal Wear');
    } else if (temp > 25) {
      list.push('Sunscreen', 'Sunglasses', 'Swimwear', 'Light Cotton Clothes');
    } else {
      list.push('Light Jacket', 'Walking Shoes', 'Umbrella');
    }
    if (description.toLowerCase().includes('rain')) {
      list.push('Raincoat', 'Waterproof Bag');
    }
    return list;
  };

  const fetchWeatherData = async (city) => {
    if (!city) return;
    try {
      const result = await getWeather(city);
      const forecastResult = await getForecast(city);
      setWeather(result);
      setForecast(forecastResult);
      if (result && result.coord && result.weather && result.weather[0]) {
        setMapCenter([result.coord.lat, result.coord.lon]);
        setPackingList(getPackingSuggestions(result.main.temp, result.weather[0].description));
        
        // Fetch landmarks
        const landmarkResults = await getNearbyLandmarks(result.coord.lat, result.coord.lon);
        const landmarksWithImages = await Promise.all(landmarkResults.map(async (l) => {
          const image = await getRandomImage(`${l.name} ${city}`);
          return { ...l, image };
        }));
        setLandmarks(landmarksWithImages);
      } else if (result) {
        // Handle case where weather data is incomplete but result exists
        setPackingList(getPackingSuggestions(result.main?.temp || 20, 'clear sky'));
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setWeather(null);
      setForecast(null);
      setLandmarks([]);
    }
  };

  useEffect(() => {
    // Initial setup if needed
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      // Trigger weather search automatically for the same place
      setSearchCity(query);
      fetchWeatherData(query);

      const results = await getDestinationSuggestions(query);
      
      // Fetch images for each destination
      const suggestionsWithImages = await Promise.all(results.map(async (dest) => {
        const image = await getRandomImage(`${dest.name} ${dest.country} travel`);
        return { ...dest, image };
      }));

      setSuggestions(suggestionsWithImages);
    } catch (error) {
      console.error('Error during search:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWeatherSearch = async (e) => {
    e.preventDefault();
    try {
      setSuggestions([]); // Clear suggestions to show gallery when searching specifically for weather/city
      await fetchWeatherData(searchCity);
    } catch (error) {
      console.error('Error during weather search:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-display font-bold text-gray-900 mb-4 tracking-tight">Discover Your Next Adventure</h1>
        <p className="text-gray-600 max-w-2xl mx-auto font-serif italic text-lg">Explore trending destinations and get personalized travel suggestions based on your mood and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Weather & Filters */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Cloud className="w-5 h-5 text-blue-500" />
              Check Weather
            </h2>
            <form onSubmit={handleWeatherSearch} className="space-y-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  placeholder="Enter city..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </form>

            {weather && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-blue-50 p-4 rounded-2xl border border-blue-100"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-blue-900">{weather.name}</span>
                  <span className="text-2xl font-black text-blue-600">{weather.main?.temp ? Math.round(weather.main.temp) : '--'}°C</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Droplets className="w-4 h-4" />
                    {weather.main?.humidity || 0}%
                  </div>
                  <div className="flex items-center gap-2 text-blue-700">
                    <Wind className="w-4 h-4" />
                    {weather.wind?.speed || 0}m/s
                  </div>
                </div>
                {weather.weather?.[0]?.description && (
                  <p className="mt-4 text-xs text-blue-600 capitalize font-medium">{weather.weather[0].description}</p>
                )}
              </motion.div>
            )}

            {forecast && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">5-Day Forecast</h3>
                <div className="space-y-3">
                  {forecast.list.filter((_, i) => i % 8 === 0).map((day, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-900">{Math.round(day.main.temp)}°C</span>
                        <img 
                          src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} 
                          alt="weather" 
                          className="w-8 h-8"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm overflow-hidden h-64">
            <h2 className="text-sm font-bold mb-4 flex items-center gap-2">
              <MapIcon className="w-4 h-4 text-orange-600" />
              Location Map
            </h2>
            <div className="h-48 rounded-2xl overflow-hidden">
              <MapContainer center={mapCenter} zoom={4} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <MapUpdater center={mapCenter} />
                {weather && <Marker position={[weather.coord.lat, weather.coord.lon]}>
                  <Popup>{weather.name}</Popup>
                </Marker>}
              </MapContainer>
            </div>
          </div>

          <div className="bg-orange-600 p-6 rounded-3xl text-white">
            <TrendingUp className="w-8 h-8 mb-4" />
            <h3 className="text-xl font-bold mb-2">Trending Now</h3>
            <p className="text-orange-100 text-sm mb-4">Bali, Indonesia is seeing a 40% increase in bookings this month.</p>
            <button className="w-full bg-white text-orange-600 py-2 rounded-xl font-bold text-sm">Explore Bali</button>
          </div>

          {packingList.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
            >
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-orange-600" />
                Packing Essentials
              </h2>
              <div className="space-y-3">
                {packingList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Main Content - Suggestions */}
        <div className="lg:col-span-3 space-y-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-grow">
              <Compass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe your dream vacation (e.g. 'Quiet beach with good seafood' or 'Snowy mountains for skiing')"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-100 disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </form>

          {landmarks.length > 0 && (
            <div className="space-y-8 py-8 border-t border-gray-100">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-display font-bold text-gray-900">Places to Visit in {searchCity}</h2>
                  <p className="text-gray-500 font-serif italic">Curated landmarks and cultural sights</p>
                </div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full">Top Attractions</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {landmarks.map((landmark, idx) => (
                  <motion.div
                    key={landmark.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={landmark.image} 
                        alt={landmark.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-gray-900 uppercase tracking-wider">
                        {landmark.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-display font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">{landmark.name}</h3>
                      <p className="text-sm text-gray-500 flex items-start gap-2 line-clamp-2">
                        <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                        {landmark.address}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
            {suggestions.length > 0 ? (
              <div className="col-span-full mb-4">
                <h2 className="text-2xl font-display font-bold text-gray-900">Personalized Suggestions</h2>
                <p className="text-gray-500 font-serif italic">Based on your preferences</p>
              </div>
            ) : null}
            {suggestions.length > 0 ? (
              suggestions.map((dest, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="relative h-48 bg-gray-100">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-orange-600" />
                      Must Visit
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-orange-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-widest">{dest.country}</span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">{dest.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-serif">{dest.description || 'Explore the beauty and culture of this amazing destination.'}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {dest.highlights.map((h, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold rounded-md uppercase">
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                      <span className="text-xs text-gray-400">Best time: <span className="text-gray-900 font-bold">{dest.bestTime}</span></span>
                      <button 
                        onClick={() => navigate('/planner', { state: { destination: dest.name } })}
                        className="text-orange-600 font-bold text-sm hover:underline"
                      >
                        Plan Trip
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              !loading && query && (
                <div className="col-span-full py-20 text-center">
                  <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Compass className="w-8 h-8 text-orange-600 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900">No suggestions found</h3>
                  <p className="text-gray-500 font-serif italic">Try describing your dream vacation differently.</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
