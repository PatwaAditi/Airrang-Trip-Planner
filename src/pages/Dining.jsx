import { useState } from 'react';
import { motion } from 'motion/react';
import { Utensils, Search, Star, MapPin, Clock, DollarSign, Info, X, Calendar as CalendarIcon, Users as UsersIcon } from 'lucide-react';
import { getNearbyRestaurants, getGeocode } from '../services/geoService';
import { getRandomImage } from '../services/imageService';
import { useNavigate } from 'react-router-dom';

const CUISINES = ['Italian', 'Japanese', 'Indian', 'Mexican', 'French', 'Thai', 'American', 'Mediterranean'];

const MOCK_MENU = [
  { name: 'Signature Appetizer', price: '$12', description: 'Chef\'s special seasonal starter' },
  { name: 'Main Course Delight', price: '$28', description: 'Locally sourced ingredients with house-made sauce' },
  { name: 'Gourmet Dessert', price: '$15', description: 'Decadent chocolate fusion with berry coulis' },
  { name: 'Craft Beverage', price: '$9', description: 'Hand-pressed botanical infusion' }
];

export default function Dining() {
  const navigate = useNavigate();
  const [city, setCity] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRest, setSelectedRest] = useState(null);
  const [showReservation, setShowReservation] = useState(false);
  const [filter, setFilter] = useState('popular');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const coords = await getGeocode(city);
      if (!coords) {
        setError('Could not find the location. Please try a different city name.');
        setLoading(false);
        return;
      }

      let results = await getNearbyRestaurants(coords.lat, coords.lon);
      
      // Apply cuisine filter if selected
      if (cuisine) {
        results = results.filter(rest => 
          rest.cuisine.toLowerCase().includes(cuisine.toLowerCase())
        );
      }

      const restaurantsWithImages = await Promise.all(results.map(async (rest) => {
        const image = await getRandomImage(`${rest.name} restaurant ${city}`);
        return { ...rest, image };
      }));

      setRestaurants(restaurantsWithImages);
      applyFilter(restaurantsWithImages, filter);
    } catch (err) {
      setError('Failed to fetch restaurants. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = (restaurantsList, filterType) => {
    let sorted = [...restaurantsList];
    
    switch(filterType) {
      case 'popular':
        sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price.length - b.price.length);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price.length - a.price.length);
        break;
      case 'rating':
        sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      default:
        sorted = restaurantsList;
    }
    
    setFilteredRestaurants(sorted);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    applyFilter(restaurants, newFilter);
  };

  const handleReserve = (e) => {
    e.preventDefault();
    navigate('/booking-details', { state: { item: { ...selectedRest, type: 'restaurant' } } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Dining Discovery</h1>
        <p className="text-gray-600">Find the best local eateries and fine dining experiences at your destination.</p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl mb-12">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600" />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Where are you going?"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold"
                required
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Cuisine</label>
            <div className="relative">
              <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600" />
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold appearance-none bg-white"
              >
                <option value="">Any Cuisine</option>
                {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Search className="w-5 h-5" />
              {loading ? 'Searching...' : 'Find Restaurants'}
            </button>
          </div>
        </form>
      </div>

      {/* Filter Options */}
      {restaurants.length > 0 && (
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {error && (
          <div className="col-span-full bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-3 text-orange-800">
            <Info className="w-5 h-5" />
            {error}
          </div>
        )}
        {filteredRestaurants.map((rest, idx) => (
          <motion.div
            key={rest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
          >
            <div className="relative h-48">
              <img 
                src={rest.image} 
                alt={rest.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-orange-600 flex items-center gap-1">
                <Star className="w-3 h-3 fill-orange-600" />
                {rest.rating}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900 truncate">{rest.name}</h3>
                <span className="text-orange-600 font-bold text-sm shrink-0 ml-2">{rest.price}</span>
              </div>
              <p className="text-gray-500 text-sm mb-4 flex items-center gap-1 truncate">
                <Utensils className="w-3 h-3" />
                {rest.cuisine} • {rest.address || rest.location}
              </p>
              <button 
                onClick={() => setSelectedRest(rest)}
                className="w-full py-2 rounded-xl border border-gray-100 font-bold text-sm hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all"
              >
                View Menu
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Menu & Reservation Modal */}
      {selectedRest && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="relative h-48">
              <img src={selectedRest.image} alt={selectedRest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <button 
                onClick={() => { setSelectedRest(null); setShowReservation(false); }}
                className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">{selectedRest.name}</h2>
                  <p className="text-gray-500">{selectedRest.cuisine} • {selectedRest.address}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowReservation(false)}
                    className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${!showReservation ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                  >
                    Menu
                  </button>
                  <button 
                    onClick={() => setShowReservation(true)}
                    className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${showReservation ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                  >
                    Reserve
                  </button>
                </div>
              </div>

              {!showReservation ? (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Chef's Selection</h3>
                  <div className="grid gap-6">
                    {MOCK_MENU.map((item, i) => (
                      <div key={i} className="flex justify-between items-start group">
                        <div>
                          <h4 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{item.name}</h4>
                          <p className="text-sm text-gray-500">{item.description}</p>
                        </div>
                        <span className="font-bold text-orange-600">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleReserve} className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900">Make a Reservation</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Date</label>
                      <div className="relative">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-600" />
                        <input type="date" className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-600" />
                        <input type="time" className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500" required />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Guests</label>
                      <div className="relative">
                        <UsersIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-600" />
                        <select className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 appearance-none bg-white font-bold">
                          {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100">
                    Confirm Reservation
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {!loading && filteredRestaurants.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <Utensils className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900">Hungry for Adventure?</h3>
          <p className="text-gray-500">Search for restaurants in your next destination.</p>
        </div>
      )}
    </div>
  );
}
