import { Utensils, Coffee, Wine, Clock } from 'lucide-react';

export default function Restaurant() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-3xl shadow-sm border border-orange-100 p-8 md:p-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        
        <div className="relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-orange-600 bg-orange-100 rounded-full">
            Culinary Excellence
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">Fine Dining at Airrang</h1>
          <p className="text-gray-600 leading-relaxed max-w-3xl mb-12 text-lg">
            Savor exquisite culinary creations prepared by our world-renowned chefs. 
            Our restaurant offers a diverse menu featuring local Indian flavors and international delicacies, 
            all served in a sophisticated smart-dining environment.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="flex flex-col items-center p-6 bg-orange-50/50 rounded-2xl border border-orange-100">
              <Utensils className="w-8 h-8 text-orange-600 mb-4" />
              <span className="font-bold text-gray-900">Gourmet Menu</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-orange-50/50 rounded-2xl border border-orange-100">
              <Coffee className="w-8 h-8 text-orange-600 mb-4" />
              <span className="font-bold text-gray-900">Artisan Coffee</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-orange-50/50 rounded-2xl border border-orange-100">
              <Wine className="w-8 h-8 text-orange-600 mb-4" />
              <span className="font-bold text-gray-900">Premium Cellar</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-orange-50/50 rounded-2xl border border-orange-100">
              <Clock className="w-8 h-8 text-orange-600 mb-4" />
              <span className="font-bold text-gray-900">24/7 Service</span>
            </div>
          </div>

          <div className="h-80 bg-gray-100 rounded-3xl overflow-hidden shadow-inner">
            <img 
              src="https://picsum.photos/seed/dining/1200/800" 
              alt="Restaurant" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
