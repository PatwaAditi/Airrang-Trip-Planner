import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { formatPrice } from '../utils/currency';
import { Star, Wifi, Coffee, Wind, Tv, Plus } from 'lucide-react';
import { collection, getDocs, addDoc, query } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function Rooms() {
  const { currency } = useCurrency();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRooms = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'rooms'));
      const roomsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRooms(roomsData);
    } catch (error) {
      console.error("Error fetching rooms: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const seedRooms = async () => {
    const sampleRooms = [
      { name: 'Standard Smart Room', price: 55, image: 'https://picsum.photos/seed/room1/800/600', amenities: ['Wifi', 'TV', 'AC'] },
      { name: 'Deluxe Garden View', price: 90, image: 'https://picsum.photos/seed/room2/800/600', amenities: ['Wifi', 'TV', 'AC', 'Coffee'] },
      { name: 'Executive Suite', price: 145, image: 'https://picsum.photos/seed/room3/800/600', amenities: ['Wifi', 'TV', 'AC', 'Coffee', 'Mini Bar'] },
      { name: 'Royal Heritage Suite', price: 180, image: 'https://picsum.photos/seed/room4/800/600', amenities: ['Wifi', 'TV', 'AC', 'Coffee', 'Mini Bar', 'Butler'] },
      { name: 'Panoramic Skyline Studio', price: 145, image: 'https://picsum.photos/seed/room5/800/600', amenities: ['Wifi', 'TV', 'AC', 'Coffee', 'View'] },
      { name: 'Family Connect Room', price: 115, image: 'https://picsum.photos/seed/room6/800/600', amenities: ['Wifi', 'TV', 'AC', 'Kitchenette'] },
    ];

    for (const room of sampleRooms) {
      await addDoc(collection(db, 'rooms'), room);
    }
    fetchRooms();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Our Stays</h1>
          <p className="text-gray-500 max-w-2xl">Choose from our curated selection of smart rooms, each designed for maximum comfort and utility.</p>
        </div>
        {rooms.length === 0 && !loading && (
          <button 
            onClick={seedRooms}
            className="flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-xl font-bold hover:bg-orange-200 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Seed Sample Rooms
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rooms.map((room, idx) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
                  <span className="text-xs font-bold text-gray-900">4.9</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                <div className="flex gap-3 mb-6">
                  <Wifi className="w-4 h-4 text-gray-400" />
                  <Tv className="w-4 h-4 text-gray-400" />
                  <Wind className="w-4 h-4 text-gray-400" />
                  <Coffee className="w-4 h-4 text-gray-400" />
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-orange-600">
                      {formatPrice(room.price, currency)}
                    </span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Per Night</span>
                  </div>
                  <Link 
                    to="/booking"
                    className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
