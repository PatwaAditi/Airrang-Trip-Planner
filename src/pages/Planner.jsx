import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { Calendar, MapPin, Plus, Trash2, DollarSign, CheckCircle, Clock, Globe, Info } from 'lucide-react';
import { generateItinerary } from '../services/aiService';
import { useCurrency } from '../context/CurrencyContext';
import { formatPrice } from '../utils/currency';

export default function Planner() {
  const location = useLocation();
  const { currency, rates } = useCurrency();
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState(3);
  const [interests, setInterests] = useState('');
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (location.state?.destination) {
      setDestination(location.state.destination);
    }
  }, [location.state]);
  const [budget, setBudget] = useState({
    flights: 0,
    hotels: 0,
    food: 0,
    activities: 0,
    other: 0
  });

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await generateItinerary(destination, duration, interests);
      if (result) {
        setItinerary(result);
      } else {
        setError('Failed to generate itinerary. Please check your API key or try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const totalBudget = Object.values(budget).reduce((acc, curr) => acc + Number(curr), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Trip Planner</h1>
        <p className="text-gray-600">Plan your perfect getaway with AI-powered itineraries and budget tracking.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-600" />
              Plan New Trip
            </h2>
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Paris, France"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days)</label>
                <input
                  type="number"
                  min="1"
                  max="14"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interests</label>
                <textarea
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="e.g. Art, History, Food, Adventure"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none h-24"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Itinerary'}
              </button>
            </form>
          </div>

          {/* Budget Calculator */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-orange-600" />
              Budget Calculator
            </h2>
            <div className="space-y-4">
              {Object.keys(budget).map((key) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key}</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                    <input
                      type="number"
                      value={budget[key]}
                      onChange={(e) => setBudget({ ...budget, [key]: e.target.value })}
                      className="w-full pl-8 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total Estimate</span>
                  <span className="text-2xl font-black text-orange-600">
                    {formatPrice(totalBudget, currency, rates)}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  Rates updated in real-time via Fixer API
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Itinerary Section */}
        <div className="lg:col-span-2">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium flex items-center gap-2">
              <Info className="w-4 h-4" />
              {error}
            </div>
          )}
          {itinerary ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-orange-50 p-6 rounded-3xl border border-orange-100">
                <div>
                  <h2 className="text-2xl font-bold text-orange-900">{destination}</h2>
                  <p className="text-orange-700">{duration} Days Itinerary</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-2xl shadow-sm">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <button 
                    onClick={() => setItinerary(null)}
                    className="p-3 bg-white rounded-2xl shadow-sm text-gray-400 hover:text-red-500 transition-colors"
                    title="Clear Itinerary"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {itinerary.map((day) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={day.day}
                  className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                      {day.day}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{day.title}</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-orange-600" />
                        Activities
                      </h4>
                      <ul className="space-y-3">
                        {day.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-600" />
                        Dining
                      </h4>
                      <div className="space-y-4">
                        {Object.entries(day.dining).map(([meal, place]) => (
                          <div key={meal} className="bg-gray-50 p-3 rounded-xl">
                            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">{meal}</span>
                            <p className="text-gray-700 text-sm">{place}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                <Calendar className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Itinerary Generated</h3>
              <p className="text-gray-500 max-w-sm">Fill in the details on the left and click "Generate Itinerary" to start planning your trip.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
