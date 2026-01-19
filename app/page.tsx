'use client';

import Link from 'next/link';
import { ShoppingBag, Shield, Truck, Lock, Heart, Pill } from 'lucide-react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { medicines } from '@/data/medicines';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const bestSellers = products.filter(p => p.bestSeller).slice(0, 4);
  const featuredMedicines = medicines.filter(m => m.featured).slice(0, 3);

  const categories = [
    { name: 'Men', slug: 'men', icon: '👨' },
    { name: 'Women', slug: 'women', icon: '👩' },
    { name: 'Couples', slug: 'couples', icon: '💑' },
    { name: 'Accessories', slug: 'accessories', icon: '🎁' },
    { name: 'Medicine Corner', slug: 'medicine', icon: '💊' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 via-primary-100/50 to-accent-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="container mx-auto max-w-7xl text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent dark:from-primary-400 dark:to-accent-400"
            >
              Welcome to SafeBuy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto"
            >
              Your trusted destination for wellness products and genuine medicines.
              Discreet, professional, and reliable.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/shop"
                  className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/50 block"
                >
                  Shop Now
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/medicine"
                  className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-accent-600 hover:to-accent-700 transition-all shadow-lg shadow-accent-500/50 block"
                >
                  Medicine Corner
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 px-4 bg-white dark:bg-gray-900">
          <div className="container mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-secondary-700 to-secondary-500 dark:from-foreground dark:to-foreground bg-clip-text text-transparent">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={category.slug === 'medicine' ? '/medicine' : `/shop?category=${category.slug}`}
                  className="bg-white dark:bg-secondary-800 p-6 rounded-xl text-center hover:shadow-xl transition-all hover:scale-105 border-2 border-transparent hover:border-primary-500 hover:shadow-primary-500/20 backdrop-blur-sm"
                >
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold text-secondary dark:text-foreground">
                    {category.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-secondary-900 dark:to-secondary-800">
          <div className="container mx-auto max-w-7xl">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
                Featured Products
              </h2>
              <Link
                href="/shop"
                className="text-primary hover:underline font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-16 px-4 bg-white dark:bg-secondary-900">
          <div className="container mx-auto max-w-7xl">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
                Best Sellers
              </h2>
              <Link
                href="/shop"
                className="text-primary hover:underline font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Medicines */}
        <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-secondary-900 dark:to-secondary-800">
          <div className="container mx-auto max-w-7xl">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
                Featured Medicines
              </h2>
              <Link
                href="/medicine"
                className="text-primary hover:underline font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredMedicines.map((medicine) => (
                <Link
                  key={medicine.id}
                  href={`/medicine/${medicine.id}`}
                  className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all hover:scale-105"
                >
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
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2 text-secondary dark:text-foreground">
                      {medicine.name}
                    </h3>
                    <div className="flex items-center justify-between">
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
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 px-4 bg-white dark:bg-secondary-900">
          <div className="container mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
              Why Choose SafeBuy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-white to-primary-50/50 dark:from-secondary-800 dark:to-secondary-900 rounded-xl border border-primary-100 dark:border-secondary-700 hover:shadow-lg transition-all"
              >
                <Truck className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                <h3 className="text-xl font-semibold mb-2 text-secondary-800 dark:text-foreground">
                  Discreet Delivery
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  All packages are shipped in plain, unmarked boxes to protect your privacy.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center p-6 bg-gradient-to-br from-white to-primary-50/50 dark:from-secondary-800 dark:to-secondary-900 rounded-xl border border-primary-100 dark:border-secondary-700 hover:shadow-lg transition-all"
              >
                <Shield className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                <h3 className="text-xl font-semibold mb-2 text-secondary-800 dark:text-foreground">
                  Genuine Medicines
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  All medicines are sourced from licensed suppliers and verified for authenticity.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-center p-6 bg-gradient-to-br from-white to-primary-50/50 dark:from-secondary-800 dark:to-secondary-900 rounded-xl border border-primary-100 dark:border-secondary-700 hover:shadow-lg transition-all"
              >
                <Lock className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-primary-400" />
                <h3 className="text-xl font-semibold mb-2 text-secondary-800 dark:text-foreground">
                  Privacy Protected
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your personal information and purchase history are kept completely confidential.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 px-4 bg-gradient-to-r from-primary-500/10 via-accent-500/10 to-primary-500/10 dark:from-primary-500/20 dark:via-accent-500/20 dark:to-primary-500/20">
          <div className="container mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-accent-600 dark:from-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
                Subscribe to Our Newsletter
              </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8">
              Get updates on new products, exclusive offers, and wellness tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-secondary dark:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/50"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
