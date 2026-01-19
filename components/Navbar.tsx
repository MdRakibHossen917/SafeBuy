'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Menu, X, Shield, Moon, Sun, User } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { useTheme } from '@/lib/theme';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCartStore();
  const { toggleTheme, theme, mounted } = useTheme();
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!mounted) {
    return null;
  }

  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/medicine', label: 'Medicine Corner' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className="bg-gradient-to-br from-primary-50 via-primary-100/50 to-accent-50 dark:from-secondary-900 dark:via-secondary-800 dark:to-secondary-900 sticky top-0 z-50 backdrop-blur-md"
    >
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <div>
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <span className="text-2xl font-bold text-secondary dark:text-foreground">
                SafeBuy
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {menuItems.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors font-medium relative block"
                >
                  <span>
                    {link.label}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              )}
            </button>
            <div>
              <Link
                href="/cart"
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                {totalItems > 0 && (
                  <span
                    className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
                  >
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
            <Link
              href="/login"
              className="hidden md:flex items-center space-x-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">Login</span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700 overflow-hidden">
            {[...menuItems, { href: '/login', label: 'Login' }].map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
