import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, Truck, Lock, Heart, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 text-secondary dark:text-foreground">
              About SafeBuy
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Your trusted destination for wellness products and genuine medicines.
              We are committed to providing discreet, professional, and reliable service.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold mb-4 text-secondary dark:text-foreground">
              Our Mission
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              At SafeBuy, we believe that everyone deserves access to quality wellness products
              and genuine medicines in a safe, discreet, and professional environment. We are
              committed to protecting your privacy while providing exceptional customer service
              and authentic products.
            </p>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-secondary dark:text-foreground">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                <Shield className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                  Trust & Safety
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We prioritize your safety and trust. All products are carefully selected
                  and verified for quality and authenticity.
                </p>
              </div>
              <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                <Lock className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                  Privacy First
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your privacy is our top priority. All orders are shipped in discreet
                  packaging, and your information is kept completely confidential.
                </p>
              </div>
              <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-md">
                <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                  Customer Care
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We are dedicated to providing exceptional customer service and support
                  throughout your shopping experience.
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-secondary dark:text-foreground">
              Why Choose SafeBuy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <Truck className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                    Discreet Delivery
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All packages are shipped in plain, unmarked boxes with no indication
                    of the contents. Your privacy is protected from order to delivery.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Award className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                    Genuine Products
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    All medicines are sourced from licensed suppliers and verified for
                    authenticity. We never compromise on quality.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Users className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                    Expert Support
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Our customer support team is available to assist you with any questions
                    or concerns. We're here to help.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-secondary dark:text-foreground">
                    Secure Shopping
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Your payment information is encrypted and secure. We use industry-standard
                    security measures to protect your data.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-8 text-center">
            <h2 className="text-3xl font-bold mb-4 text-secondary dark:text-foreground">
              Have Questions?
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              We're here to help. Contact us anytime for assistance.
            </p>
            <a
              href="/contact"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
