"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-200">
      {/* Top Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 lg:py-5">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold tracking-wider">
              LOGO
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-semibold uppercase tracking-wide hover:text-gray-600">
                Shop
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase tracking-wide hover:text-gray-600">
                Skills
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase tracking-wide hover:text-gray-600">
                Stories
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase tracking-wide hover:text-gray-600">
                About
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase tracking-wide hover:text-gray-600">
                Contact Us
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded" aria-label="Search">
                <Search size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" aria-label="Wishlist">
                <Heart size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" aria-label="Shopping bag">
                <ShoppingBag size={20} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded" aria-label="Account">
                <User size={20} />
              </button>

              {/* Language Selector */}
              <button className="text-xs font-semibold px-3 py-1 border border-gray-300 rounded hover:bg-gray-100">
                ENG
              </button>

              {/* Mobile Menu Button */}
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2" aria-label="Menu">
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 border-t pt-4 flex flex-col gap-3">
              <Link href="#" className="text-sm font-semibold uppercase hover:text-gray-600">
                Shop
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase hover:text-gray-600">
                Skills
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase hover:text-gray-600">
                Stories
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase hover:text-gray-600">
                About
              </Link>
              <Link href="#" className="text-sm font-semibold uppercase hover:text-gray-600">
                Contact Us
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
