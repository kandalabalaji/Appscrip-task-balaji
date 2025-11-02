import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <div>
              <h3 className="text-lg font-semibold mb-4">BE THE FIRST TO KNOW</h3>
              <p className="text-gray-400 text-sm mb-6">Sign up for updates from metta muse.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your e-mail..."
                  className="flex-1 bg-white text-black px-4 py-3 text-sm outline-none"
                  aria-label="Email for newsletter"
                />
                <button className="border border-gray-600 px-6 py-3 text-sm font-semibold hover:bg-gray-900 transition-colors">
                  SUBSCRIBE
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">CONTACT US</h3>
              <div className="space-y-3 text-sm text-gray-400">
                <p>+44 221 133 5360</p>
                <p>customercare@mettamuse.com</p>
                <div className="pt-4">
                  <p className="text-white font-semibold mb-2">CURRENCY</p>
                  <button className="text-sm font-semibold">🇺🇸 USD</button>
                  <p className="text-xs text-gray-500 mt-2">
                    Transactions will be completed in Euros and a currency reference is available on hover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase">metta muse</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Stories
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Artisans
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Boutiques
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    EU Compliances Docs
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase">QUICK LINKS</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Orders & Shipping
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Join/Login as a Seller
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Payment & Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Return & Refunds
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-sm mb-4 uppercase">FOLLOW US</h4>
              <div className="flex gap-3 mb-8">
                <Link
                  href="#"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <span className="text-xs">f</span>
                </Link>
                <Link
                  href="#"
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <span className="text-xs">in</span>
                </Link>
              </div>

              <h4 className="font-semibold text-sm mb-4 uppercase">metta muse ACCEPTS</h4>
              <div className="flex flex-wrap gap-2">
                {["Google Pay", "Mastercard", "PayPal", "American Express", "Apple Pay"].map((method) => (
                  <span key={method} className="bg-gray-800 text-xs px-2 py-1 rounded">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="px-4 py-6 text-center text-xs text-gray-500">
        Copyright © 2023 mettamuse. All rights reserved.
      </div>
    </footer>
  )
}
