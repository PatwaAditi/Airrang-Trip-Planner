import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckSquare, Plus, Trash2, Luggage, Shield, CreditCard, Smartphone, Briefcase, Heart } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 1, text: 'Passport & Visas', category: 'Documents', completed: false },
  { id: 2, text: 'Travel Insurance', category: 'Documents', completed: false },
  { id: 3, text: 'Flight Tickets', category: 'Documents', completed: false },
  { id: 4, text: 'Hotel Reservations', category: 'Documents', completed: false },
  { id: 5, text: 'Universal Adapter', category: 'Electronics', completed: false },
  { id: 6, text: 'Power Bank', category: 'Electronics', completed: false },
  { id: 7, text: 'First Aid Kit', category: 'Health', completed: false },
  { id: 8, text: 'Prescription Meds', category: 'Health', completed: false },
];

const CATEGORIES = [
  { name: 'Documents', icon: <Shield className="w-4 h-4" /> },
  { name: 'Electronics', icon: <Smartphone className="w-4 h-4" /> },
  { name: 'Clothing', icon: <Luggage className="w-4 h-4" /> },
  { name: 'Health', icon: <Heart className="w-4 h-4" /> },
  { name: 'Finance', icon: <CreditCard className="w-4 h-4" /> },
  { name: 'Other', icon: <Briefcase className="w-4 h-4" /> },
];

export default function Checklist() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('vacation_checklist');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });
  const [newItem, setNewItem] = useState('');
  const [newCategory, setNewCategory] = useState('Other');

  useEffect(() => {
    localStorage.setItem('vacation_checklist', JSON.stringify(items));
  }, [items]);

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const item = {
      id: Date.now(),
      text: newItem,
      category: newCategory,
      completed: false
    };
    setItems([...items, item]);
    setNewItem('');
  };

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const progress = Math.round((items.filter(i => i.completed).length / items.length) * 100) || 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Vacation Checklist</h1>
          <p className="text-gray-600">Don't leave anything behind. Track your essentials here.</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-orange-600">{progress}%</span>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Completed</p>
        </div>
      </div>

      <div className="w-full h-3 bg-gray-100 rounded-full mb-12 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Add Item Form */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-orange-600" />
              Add Item
            </h2>
            <form onSubmit={addItem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
                <input
                  type="text"
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  placeholder="e.g. Sunscreen"
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:bg-orange-700 transition-colors"
              >
                Add to List
              </button>
            </form>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="md:col-span-2 space-y-8">
          {CATEGORIES.map(cat => {
            const catItems = items.filter(i => i.category === cat.name);
            if (catItems.length === 0) return null;

            return (
              <div key={cat.name}>
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  {cat.icon}
                  {cat.name}
                </h3>
                <div className="space-y-2">
                  <AnimatePresence>
                    {catItems.map(item => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className={`group flex items-center justify-between p-4 rounded-2xl border transition-all ${
                          item.completed ? 'bg-gray-50 border-transparent' : 'bg-white border-gray-100 shadow-sm'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => toggleItem(item.id)}
                            className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${
                              item.completed ? 'bg-orange-600 border-orange-600 text-white' : 'border-gray-200 hover:border-orange-400'
                            }`}
                          >
                            {item.completed && <CheckSquare className="w-4 h-4" />}
                          </button>
                          <span className={`font-medium ${item.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                            {item.text}
                          </span>
                        </div>
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
