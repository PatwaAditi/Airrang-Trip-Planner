import { Hotel, Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-orange-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-orange-600 p-1.5 rounded-lg">
                <Hotel className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-orange-900">Airrang</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Experience Smart Hospitality. Combining traditional Indian warmth with modern technology for the perfect stay.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 hover:bg-orange-600 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="/" className="hover:text-orange-600 transition-colors">Home</a></li>
              <li><a href="/rooms" className="hover:text-orange-600 transition-colors">Our Rooms</a></li>
              <li><a href="/restaurant" className="hover:text-orange-600 transition-colors">Restaurant</a></li>
              <li><a href="/booking" className="hover:text-orange-600 transition-colors">Book Now</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-orange-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-600" />
                <span>hello@airrang.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-600" />
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-orange-600" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-orange-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-xs font-medium">
            &copy; {new Date().getFullYear()} Airrang Hotels. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <span>Made with ❤️ in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
