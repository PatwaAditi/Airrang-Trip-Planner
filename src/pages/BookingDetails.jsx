import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Users, UserPlus, Trash2, ArrowRight, ArrowLeft, Plane, Hotel } from 'lucide-react';

import { useCurrency } from '../context/CurrencyContext';
import { formatPrice } from '../utils/currency';

export default function BookingDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currency, rates } = useCurrency();
  const item = location.state?.item;

  const [details, setDetails] = useState([
    { firstName: '', lastName: '', age: '', gender: 'male' }
  ]);
  const [phone, setPhone] = useState('');

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900">No booking item selected</h2>
        <button 
          onClick={() => navigate(-1)}
          className="mt-4 text-orange-600 font-bold hover:underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  const isFlight = item.type === 'flight';

  const handleAddPerson = () => {
    setDetails([...details, { firstName: '', lastName: '', age: '', gender: 'male' }]);
  };

  const handleRemovePerson = (index) => {
    if (details.length > 1) {
      setDetails(details.filter((_, i) => i !== index));
    }
  };

  const handleChange = (index, field, value) => {
    const newDetails = [...details];
    newDetails[index][field] = value;
    setDetails(newDetails);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/payment', { 
      state: { 
        item: {
          ...item,
          price: item.price * details.length // Update price based on number of people
        },
        bookingDetails: {
          people: details,
          phone: phone
        }
      } 
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Selection
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {isFlight ? 'Passenger Details' : 'Guest Details'}
                </h1>
                <p className="text-sm text-gray-500">Please enter the details exactly as they appear on ID cards.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {details.map((person, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50 relative"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                      {isFlight ? `Passenger ${index + 1}` : `Guest ${index + 1}`}
                    </span>
                    {details.length > 1 && (
                      <button 
                        type="button"
                        onClick={() => handleRemovePerson(index)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">First Name</label>
                      <input
                        type="text"
                        required
                        value={person.firstName}
                        onChange={(e) => handleChange(index, 'firstName', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                        placeholder="e.g. John"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Last Name</label>
                      <input
                        type="text"
                        required
                        value={person.lastName}
                        onChange={(e) => handleChange(index, 'lastName', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                        placeholder="e.g. Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Age</label>
                      <input
                        type="number"
                        required
                        min="0"
                        max="120"
                        value={person.age}
                        onChange={(e) => handleChange(index, 'age', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                        placeholder="e.g. 25"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Gender</label>
                      <select
                        value={person.gender}
                        onChange={(e) => handleChange(index, 'gender', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              ))}

              <button
                type="button"
                onClick={handleAddPerson}
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 font-bold hover:border-orange-500 hover:text-orange-600 transition-all flex items-center justify-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                Add Another {isFlight ? 'Passenger' : 'Guest'}
              </button>

              <div className="pt-8 border-t border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {isFlight ? 'Tickets' : 'Room numbers'} will be sent to this number via SMS.
                </p>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2 tracking-widest">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g. +1 234 567 8900"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2"
              >
                Proceed to Payment
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-8">
            <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
            <div className="space-y-4">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {isFlight ? <Plane className="w-4 h-4 text-orange-600" /> : <Hotel className="w-4 h-4 text-orange-600" />}
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">
                    {isFlight ? 'Flight' : 'Hotel'}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900">{item.name}</h4>
                <p className="text-sm text-gray-500">
                  {isFlight ? `${item.from} → ${item.to}` : (item.address || 'Standard Room')}
                </p>
              </div>
              <div className="pt-4 border-t border-gray-50 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Price per person</span>
                  <span className="font-bold">{formatPrice(item.price, currency, rates)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Number of people</span>
                  <span className="font-bold">x {details.length}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-gray-100">
                  <span className="font-bold text-gray-900">Subtotal</span>
                  <span className="text-xl font-black text-orange-600">
                    {formatPrice(item.price * details.length, currency, rates)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
