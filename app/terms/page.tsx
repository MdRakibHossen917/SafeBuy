import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FileText, AlertTriangle, Shield, ShoppingCart } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <FileText className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl font-bold mb-4 text-secondary dark:text-foreground">
              Terms of Service
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground flex items-center">
                <FileText className="w-6 h-6 mr-2 text-primary" />
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                By accessing and using the SafeBuy website, you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to these Terms of Service, please do not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground flex items-center">
                <AlertTriangle className="w-6 h-6 mr-2 text-primary" />
                2. Age Requirement
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You must be at least 18 years of age to use this website and purchase products. By using this website, you represent 
                and warrant that you are at least 18 years old. We reserve the right to request proof of age at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground flex items-center">
                <ShoppingCart className="w-6 h-6 mr-2 text-primary" />
                3. Products and Services
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">Product Information</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    We strive to provide accurate product descriptions and images. However, we do not warrant that product descriptions 
                    or other content on this site is accurate, complete, reliable, current, or error-free.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">Medicine Disclaimer</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    All medicines and supplements sold on SafeBuy are for informational purposes only. You must consult a registered 
                    doctor before using any medicine or supplement. We are not responsible for any adverse effects resulting from the use 
                    of products purchased from our website.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">Product Availability</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    We reserve the right to limit the quantity of items purchased per person, per household, or per order. We also reserve 
                    the right to discontinue any product at any time.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                4. Pricing and Payment
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                All prices are displayed in USD and are subject to change without notice. We reserve the right to correct any pricing errors. 
                Payment must be made at the time of purchase using accepted payment methods.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                5. Shipping and Delivery
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">Discreet Packaging</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    All orders are shipped in plain, unmarked boxes with no indication of the contents. We take your privacy seriously 
                    and ensure all packages are discreet.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-secondary dark:text-foreground">Delivery Times</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Estimated delivery times are provided at checkout but are not guaranteed. We are not responsible for delays caused by 
                    shipping carriers or customs.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                6. Returns and Refunds
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Due to the nature of our products, we have a strict return policy. Returns are only accepted for unopened, unused products 
                within 30 days of purchase. For hygiene and safety reasons, certain products may not be eligible for return. Please contact 
                our customer service for return authorization.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                7. User Accounts
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility 
                for all activities that occur under your account. We reserve the right to refuse service, terminate accounts, or cancel 
                orders at our discretion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                8. Prohibited Uses
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                You may not use our website:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                <li>To submit false or misleading information</li>
                <li>To upload or transmit viruses or any other type of malicious code</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground flex items-center">
                <Shield className="w-6 h-6 mr-2 text-primary" />
                9. Disclaimer of Warranties
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, SafeBuy excludes 
                all representations, warranties, conditions, and terms relating to our website and the use of this website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                10. Limitation of Liability
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                In no event shall SafeBuy, its directors, employees, or agents be liable for any indirect, incidental, special, 
                consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other 
                intangible losses, resulting from your use of the website or products.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                11. Indemnification
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                You agree to defend, indemnify, and hold harmless SafeBuy and its licensee and licensors, and their employees, 
                contractors, agents, officers and directors, from and against any and all claims, damages, obligations, losses, 
                liabilities, costs or debt, and expenses (including but not limited to attorney's fees).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                12. Governing Law
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                These Terms shall be interpreted and governed by the laws of the United States, without regard to its conflict of law 
                provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                13. Changes to Terms
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, 
                we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will 
                be determined at our sole discretion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-secondary dark:text-foreground">
                14. Contact Information
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Email:</strong> legal@safebuy.com<br />
                  <strong>Phone:</strong> +1 (234) 567-890<br />
                  <strong>Address:</strong> 123 Business Street, City, State 12345, United States
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

