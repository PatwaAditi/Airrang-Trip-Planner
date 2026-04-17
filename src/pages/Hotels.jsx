import { useState } from 'react';
import { motion } from 'motion/react';
import { Hotel, Search, MapPin, Star, Info, ArrowRight, CreditCard, Filter } from 'lucide-react';
import { getRandomImage } from '../services/imageService';
import { getNearbyHotels, getGeocode } from '../services/geoService';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { formatPrice } from '../utils/currency';

export default function Hotels() {
  const navigate = useNavigate();
  const { currency, rates } = useCurrency();
  const [cityName, setCityName] = useState('');
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('popular');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const coords = await getGeocode(cityName);
      if (!coords) {
        setError('Could not find the location. Please try a different city name.');
        setLoading(false);
        return;
      }

      const results = await getNearbyHotels(coords.lat, coords.lon);
      
      const hotelsWithImages = await Promise.all(results.map(async (hotel) => {
        const image = await getRandomImage(`${hotel.name} hotel ${cityName}`);
        // Add a random price if not provided
        const price = Math.floor(Math.random() * 400) + 100;
        return { ...hotel, image, price };
      }));

      setHotels(hotelsWithImages);
      applyFilter(hotelsWithImages, filter);
    } catch (err) {
      setError('Failed to fetch hotels. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = (hotelsList, filterType) => {
    let sorted = [...hotelsList];
    
    switch(filterType) {
      case 'popular':
        sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      default:
        sorted = hotelsList;
    }
    
    setFilteredHotels(sorted);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    applyFilter(hotels, newFilter);
  };

  const handleBook = (hotel) => {
    navigate('/booking-details', { state: { item: { ...hotel, type: 'hotel' } } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Hotel Comparison</h1>
        <p className="text-gray-600">Compare external hotel options and find the best stay for your trip.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl mb-12">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="relative flex-grow">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600" />
            <input
              type="text"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              placeholder="Enter City Name (e.g. Paris, London, New York)"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold shadow-sm"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Search className="w-5 h-5" />
            {loading ? 'Searching...' : 'Search Hotels'}
          </button>
        </form>
      </div>

      {/* Filter Options */}
      {hotels.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => handleFilterChange('popular')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
              filter === 'popular' 
                ? 'bg-orange-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Star className="w-4 h-4" />
            Popular
          </button>
          <button
            onClick={() => handleFilterChange('price-low')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              filter === 'price-low' 
                ? 'bg-orange-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Price: Low to High
          </button>
          <button
            onClick={() => handleFilterChange('price-high')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
              filter === 'price-high' 
                ? 'bg-orange-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Price: High to Low
          </button>
          <button
            onClick={() => handleFilterChange('rating')}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
              filter === 'rating' 
                ? 'bg-orange-600 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Star className="w-4 h-4" />
            Based on Rating
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {error && (
          <div className="col-span-full bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-3 text-orange-800">
            <Info className="w-5 h-5" />
            {error}
          </div>
        )}

        {filteredHotels.map((hotel, idx) => (
          <motion.div
            key={hotel.hotelId}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="relative h-48 bg-gray-100">
              <img
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 flex items-center gap-1">
                <Star className="w-3 h-3 fill-orange-600" />
                {hotel.rating}
              </div>
              <div className="absolute bottom-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg">
                {formatPrice(hotel.price, currency, rates)}/night
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">{hotel.name}</h3>
              <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {hotel.address || 'Nearby'} • {hotel.distance} KM from center
              </p>
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-50">
                <button 
                  onClick={() => handleBook(hotel)}
                  className="w-full bg-gray-900 text-white py-2 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all"
                >
                  <CreditCard className="w-4 h-4" />
                  Book Now
                </button>
                <button 
                  onClick={() => alert(`Comparing ${hotel.name} with other hotels...`)}
                  className="w-full py-2 rounded-xl border border-gray-100 font-bold text-sm flex items-center justify-center gap-1 hover:bg-gray-50 transition-all"
                >
                  Compare <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {!loading && filteredHotels.length === 0 && !error && (
          <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <Hotel className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900">Find Your Perfect Stay</h3>
            <p className="text-gray-500">Enter a city code to compare hotels from external sources.</p>
          </div>
        )}
      </div>
    </div>
  );
}
