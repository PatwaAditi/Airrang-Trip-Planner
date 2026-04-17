import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Plane, Search, Calendar, Users, ArrowRight, Info, Star, Filter } from 'lucide-react';
import { searchFlights } from '../services/flightService';
import { useCurrency } from '../context/CurrencyContext';
import { formatPrice } from '../utils/currency';

export default function Flights() {
  const navigate = useNavigate();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('popular');
  const { currency, rates } = useCurrency();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const results = await searchFlights(origin, destination);
      setFlights(results);
      applyFilter(results, filter);
    } catch (err) {
      setError('Failed to fetch flights. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilter = (flightsList, filterType) => {
    let sorted = [...flightsList];
    
    switch(filterType) {
      case 'popular':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted = flightsList;
    }
    
    setFilteredFlights(sorted);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    applyFilter(flights, newFilter);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Flight Search</h1>
        <p className="text-gray-600">Find the best flight deals across hundreds of airlines.</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl mb-12">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">From</label>
            <div className="relative">
              <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600 -rotate-45" />
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. New York"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold"
                required
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">To</label>
            <div className="relative">
              <Plane className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600 rotate-45" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Paris"
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold"
                required
              />
            </div>
          </div>
          <div className="relative">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-600" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none font-bold"
                required
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Search className="w-5 h-5" />
              {loading ? 'Searching...' : 'Search Flights'}
            </button>
          </div>
        </form>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {error && (
          <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-3 text-orange-800">
            <Info className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Filter Options */}
        {flights.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-8">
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

        {filteredFlights.map((flight, idx) => (
          <motion.div
            key={flight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-8 flex-grow">
                <div className="text-center">
                  <span className="text-3xl font-black text-gray-900">{flight.from}</span>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Departure</p>
                </div>
                <div className="flex-grow flex flex-col items-center relative">
                  <div className="w-full h-[2px] bg-gray-100 absolute top-1/2 -translate-y-1/2" />
                  <div className="relative z-10 bg-white px-4 text-center">
                    <Plane className="w-6 h-6 text-orange-600 rotate-90 mx-auto" />
                    <span className="text-[10px] font-bold text-gray-400 uppercase block mt-1">{flight.airline}</span>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-3xl font-black text-gray-900">{flight.to}</span>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-tighter">Arrival</p>
                </div>
              </div>

              <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
                <div className="flex-grow md:flex-grow-0">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-widest block mb-1">Price</span>
                  <span className="text-3xl font-black text-orange-600">
                    {formatPrice(flight.price, currency, rates)}
                  </span>
                </div>
                <button 
                  onClick={() => navigate('/booking-details', { 
                    state: { 
                      item: {
                        id: flight.id,
                        name: `${flight.airline}: ${flight.from} to ${flight.to}`,
                        price: flight.price,
                        type: 'flight',
                        airline: flight.airline,
                        from: flight.from,
                        to: flight.to,
                        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109c055?auto=format&fit=crop&w=800&q=80' // Placeholder flight image
                      } 
                    } 
                  })}
                  className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                >
                  Select
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {!loading && filteredFlights.length === 0 && !error && (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <Plane className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900">Start Your Search</h3>
            <p className="text-gray-500">Enter your travel details above to find available flights.</p>
          </div>
        )}
      </div>
    </div>
  );
}
