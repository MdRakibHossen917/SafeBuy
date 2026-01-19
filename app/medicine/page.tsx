'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { medicines } from '@/data/medicines';
import { Medicine } from '@/types';
import { useCartStore } from '@/lib/store';
import { ShoppingCart, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MedicinePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const categories = [
    { id: 'all', name: 'All Medicines' },
    { id: 'sexual-wellness', name: 'Sexual Wellness' },
    { id: 'general-health', name: 'General Health' },
    { id: 'supplements', name: 'Supplements' },
    { id: 'personal-care', name: 'Personal Care' },
  ];

  const filteredMedicines = selectedCategory
    ? medicines.filter((m) => m.category === selectedCategory)
    : medicines;

  const handleAddToCart = (medicine: Medicine) => {
    addItem({
      id: medicine.id,
      name: medicine.name,
      price: medicine.price,
      image: medicine.image,
      type: 'medicine',
    });
    toast.success('Added to cart!');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-4xl font-bold mb-4 text-secondary dark:text-foreground">
            Medicine Corner
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Genuine medicines and wellness supplements. Always consult a registered doctor before use.
          </p>

          {/* Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mb-8 rounded">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                  Important Disclaimer
                </h3>
                <p className="text-yellow-700 dark:text-yellow-400 text-sm">
                  Consult a registered doctor before use. This information is for educational purposes only and should not replace professional medical advice.
                </p>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id === 'all' ? null : cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    (cat.id === 'all' && !selectedCategory) ||
                    selectedCategory === cat.id
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-secondary dark:text-foreground hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Medicines Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedicines.map((medicine) => (
              <div
                key={medicine.id}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all"
              >
                <Link href={`/medicine/${medicine.id}`}>
                  <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative">
                    <img
                      src={medicine.image}
                      alt={medicine.name}
                      className="w-full h-full object-cover"
                    />
                    {medicine.originalPrice && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                        {Math.round(((medicine.originalPrice - medicine.price) / medicine.originalPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-4">
                  <Link href={`/medicine/${medicine.id}`}>
                    <h3 className="font-semibold text-lg mb-2 text-secondary dark:text-foreground hover:text-primary transition-colors">
                      {medicine.name}
                    </h3>
                  </Link>
                  {medicine.usage && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {medicine.usage}
                    </p>
                  )}
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-2xl font-bold text-primary">
                        ${medicine.price}
                      </span>
                      {medicine.originalPrice && (
                        <span className="text-gray-500 line-through ml-2">
                          ${medicine.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddToCart(medicine)}
                    disabled={!medicine.inStock}
                    className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
