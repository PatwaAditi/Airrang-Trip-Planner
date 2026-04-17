import { motion } from 'motion/react';
import { Link, Navigate } from 'react-router-dom';
import { Shield, Zap, Heart, Star, ArrowRight, Coffee, Wifi, Car } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/currency';

const FEATURED_ROOMS = [
  {
    id: 1,
    name: 'Royal Heritage Suite',
    price: 180,
    image: 'https://picsum.photos/seed/heritage/800/600',
    tag: 'Popular',
  },
  {
    id: 2,
    name: 'Modern Zen Room',
    price: 100,
    image: 'https://picsum.photos/seed/zen/800/600',
    tag: 'New',
  },
  {
    id: 3,
    name: 'Panoramic Skyline Studio',
    price: 145,
    image: 'https://picsum.photos/seed/skyline/800/600',
    tag: 'Best View',
  },
];

const FEATURES = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Smart Check-in',
    desc: 'Skip the queue with our AI-powered mobile check-in system.',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Secure Stays',
    desc: 'Advanced security protocols for your peace of mind.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Curated Experiences',
    desc: 'Personalized local tours and activities just for you.',
  },
];

export default function Home() {
  const { currency } = useCurrency();
  const { user } = useAuth();

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-orange-50 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-300 via-transparent to-transparent"></div>
          {/* Subtle Indian Pattern Overlay */}
          <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#ea580c 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-orange-600 bg-orange-100 rounded-full">
              Redefining Hospitality
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Welcome to <span className="text-orange-600">Airrang</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience Smart Hospitality. Discover a blend of traditional Indian warmth and cutting-edge technology for your perfect stay.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="bg-orange-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2 group">
                {user ? 'Book Your Stay' : 'Start Booking'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Airrang?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We combine modern efficiency with timeless comfort to make your travel seamless.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-orange-50/50 border border-orange-100/50 text-center"
              >
                <div className="w-14 h-14 bg-orange-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-orange-100">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-600/10 skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">The Airrang <br/><span className="text-orange-500">Experience</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                From the moment you step in, our smart systems personalize your environment. Lighting, temperature, and even your favorite morning coffee are just a tap away.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-orange-500">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <span className="font-medium">Artisan Cafe</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-orange-500">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <span className="font-medium">Ultra-fast Wi-Fi</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-orange-500">
                    <Car className="w-5 h-5" />
                  </div>
                  <span className="font-medium">Valet Parking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-orange-500">
                    <Star className="w-5 h-5" />
                  </div>
                  <span className="font-medium">5-Star Service</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/seed/interior1/400/500" alt="Interior" className="rounded-2xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/interior2/400/300" alt="Interior" className="rounded-2xl w-full h-40 object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 pt-12">
                <img src="https://picsum.photos/seed/interior3/400/300" alt="Interior" className="rounded-2xl w-full h-40 object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/interior4/400/500" alt="Interior" className="rounded-2xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Featured Rooms</h2>
              <p className="text-gray-500">Handpicked stays for your next journey.</p>
            </div>
            <Link to="/rooms" className="text-orange-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_ROOMS.map((room) => (
              <motion.div
                key={room.id}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-orange-600 text-xs font-bold rounded-full uppercase tracking-wider">
                      {room.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Starting from</span>
                      <span className="text-2xl font-black text-orange-600">
                        {formatPrice(room.price, currency)}
                      </span>
                    </div>
                    <Link to="/booking" className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors">
                      <ArrowRight className="w-6 h-6" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(white 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready for a Smart Stay?</h2>
          <p className="text-orange-100 text-lg mb-10">Join thousands of travelers who choose Airrang for a smarter, more comfortable travel experience.</p>
          <Link to="/booking" className="inline-block bg-white text-orange-600 px-12 py-5 rounded-2xl font-black text-lg hover:bg-orange-50 transition-all shadow-2xl shadow-orange-900/20">
            Book Your Room Now
          </Link>
        </div>
      </section>
    </div>
  );
}
