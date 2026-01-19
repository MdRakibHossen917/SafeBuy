'use client';

import { useState, useEffect } from 'react';
import { Shield, X } from 'lucide-react';

interface AgeVerificationProps {
  onVerify: () => void;
  onDecline: () => void;
}

export default function AgeVerification({ onVerify, onDecline }: AgeVerificationProps) {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const verified = localStorage.getItem('ageVerified');
    if (verified === 'true') {
      setIsOpen(false);
      onVerify();
    }
  }, [onVerify]);

  const handleVerify = () => {
    localStorage.setItem('ageVerified', 'true');
    setIsOpen(false);
    onVerify();
  };

  const handleDecline = () => {
    setIsOpen(false);
    onDecline();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-2xl max-w-md w-full p-8 text-center">
        <Shield className="w-16 h-16 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
          Age Verification Required
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          You must be 18 years or older to view and purchase adult products.
          By clicking &quot;I am 18+&quot;, you confirm that you are of legal age.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleVerify}
            className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            I am 18+
          </button>
          <button
            onClick={handleDecline}
            className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            I am under 18
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
          This website contains adult products. Age verification is required by law.
        </p>
      </div>
    </div>
  );
}
