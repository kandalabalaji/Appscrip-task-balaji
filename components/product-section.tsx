"use client"

import { useState } from "react"
import ProductGrid from "@/components/product-grid"
import Filters from "@/components/filters"
import { ChevronDown } from "lucide-react"

export default function ProductSection() {
  const [sortBy, setSortBy] = useState("RECOMMENDED")

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6 md:gap-8">
          {/* Sidebar Filters */}
          <div className="hidden md:block w-48 flex-shrink-0 border-r border-gray-200 pr-8">
            <Filters />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header with count and sort */}
            <div className="mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <p className="text-sm font-semibold">3425 ITEMS</p>
                  <button className="text-sm text-gray-500 hover:text-black">← HIDE FILTER</button>
                </div>

                <div className="relative">
                  <button className="flex items-center gap-2 text-sm font-semibold hover:text-gray-600">
                    {sortBy}
                    <ChevronDown size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <ProductGrid />
          </div>
        </div>
      </div>
    </section>
  )
}
