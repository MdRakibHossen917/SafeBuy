'use client';

import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { medicines } from '@/data/medicines';
import { useCartStore } from '@/lib/store';
import { ShoppingCart, AlertTriangle, ArrowLeft, Minus, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function MedicineDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const medicineId = params.id as string;
  const medicine = medicines.find((m) => m.id === medicineId);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  if (!medicine) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Medicine not found</h1>
            <button
              onClick={() => router.push('/medicine')}
              className="text-primary hover:underline"
            >
              Back to Medicine Corner
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: medicine.id,
        name: medicine.name,
        price: medicine.price,
        image: medicine.image,
        type: 'medicine',
      });
    }
    toast.success(`${quantity} item(s) added to cart!`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          <button
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          {/* Disclaimer */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mb-8 rounded">
            <div className="flex items-start">
              <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                  Important: Consult a Registered Doctor
                </h3>
                <p className="text-yellow-700 dark:text-yellow-400 text-sm">
                  This information is for educational purposes only. Always consult a registered doctor before use. Do not self-medicate.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image */}
            <div>
              <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={medicine.image}
                  alt={medicine.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Medicine Info */}
            <div>
              <h1 className="text-4xl font-bold mb-4 text-secondary dark:text-foreground">
                {medicine.name}
              </h1>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">
                  ${medicine.price}
                </span>
                {medicine.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-500 line-through ml-3">
                      ${medicine.originalPrice}
                    </span>
                    <span className="ml-3 text-green-600 font-semibold">
                      Save ${(medicine.originalPrice - medicine.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              <div className="mb-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {medicine.description}
                </p>
              </div>

              {/* Usage Info */}
              {medicine.usage && (
                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">
                    Usage:
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">{medicine.usage}</p>
                </div>
              )}

              {/* Dosage Info */}
              {medicine.dosage && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">
                    Dosage (UI Only - Consult Doctor):
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">{medicine.dosage}</p>
                </div>
              )}

              {/* Warnings */}
              {medicine.warnings && medicine.warnings.length > 0 && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-600 dark:text-red-400" />
                    Warnings:
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                    {medicine.warnings.map((warning, idx) => (
                      <li key={idx}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2 text-secondary dark:text-foreground">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={!medicine.inStock}
                className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mb-4"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>

              {!medicine.inStock && (
                <p className="text-red-500 text-center">Out of Stock</p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
