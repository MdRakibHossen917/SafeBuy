'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      type: 'product',
    });
    toast.success('Added to cart!');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Link
        href={`/shop/${product.id}`}
        className="bg-white dark:bg-secondary-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:shadow-primary-500/20 transition-all group h-full flex flex-col block border border-gray-100 dark:border-secondary-700"
      >
        <motion.div 
          className="aspect-square bg-gray-100 dark:bg-gray-800 relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          {product.originalPrice && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold"
            >
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </motion.span>
          )}
          {product.bestSeller && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              className="absolute top-2 left-2 bg-primary text-white px-2 py-1 rounded text-sm font-semibold"
            >
              Best Seller
            </motion.span>
          )}
          <motion.button
            onClick={handleAddToCart}
            initial={{ opacity: 0, scale: 0 }}
            whileHover={{ opacity: 1, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary/90 shadow-lg"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </motion.div>
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="font-semibold text-lg mb-2 text-secondary dark:text-foreground line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center justify-between mt-auto">
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-primary"
              >
                ${product.price}
              </motion.span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through ml-2">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            {product.rating && (
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <span>⭐ {product.rating}</span>
                {product.reviews && (
                  <span className="ml-1">({product.reviews})</span>
                )}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
