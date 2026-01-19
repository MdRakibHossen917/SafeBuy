'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import AgeVerification from '@/components/AgeVerification';
import { products } from '@/data/products';
import { Product } from '@/types';
import { Filter, X } from 'lucide-react';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [showFilters, setShowFilters] = useState(false);
  const [ageVerified, setAgeVerified] = useState(false);
  const [showAgeModal, setShowAgeModal] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('ageVerified');
    if (verified === 'true') {
      setAgeVerified(true);
    } else {
      setShowAgeModal(true);
    }
  }, []);

  useEffect(() => {
    let filtered = products;
    if (selectedCategory) {
      filtered = products.filter((p) => p.category === selectedCategory);
    }
    setFilteredProducts(filtered);
  }, [selectedCategory]);

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'men', name: 'Men' },
    { id: 'women', name: 'Women' },
    { id: 'couples', name: 'Couples' },
    { id: 'accessories', name: 'Accessories' },
  ];

  const handleAgeVerify = () => {
    setAgeVerified(true);
    setShowAgeModal(false);
  };

  const handleAgeDecline = () => {
    window.location.href = '/';
  };

  if (showAgeModal) {
    return <AgeVerification onVerify={handleAgeVerify} onDecline={handleAgeDecline} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-8 text-secondary dark:text-foreground"
          >
            Shop
          </motion.h1>

          {/* Filters */}
          <div className="mb-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg mb-4"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>

            <div
              className={`${
                showFilters ? 'block' : 'hidden'
              } md:block bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-6`}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-secondary dark:text-foreground">
                  Categories
                </h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id === 'all' ? null : cat.id);
                      setShowFilters(false);
                    }}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      (cat.id === 'all' && !selectedCategory) ||
                      selectedCategory === cat.id
                        ? 'bg-primary text-white'
                        : 'bg-white dark:bg-gray-900 text-secondary dark:text-foreground hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No products found in this category.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
