"use client"

import Link from "next/link"

import { useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Striped Pouch",
    image: "/striped-fabric-pouch-with-handles.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 2,
    name: "Blue Stripe Bag",
    image: "/blue-striped-travel-bag.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 3,
    name: "Orange Woven Bag",
    image: "/orange-woven-crossbody-bag.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 4,
    name: "Leather Keychain",
    image: "/orange-leather-keychain-holder.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 5,
    name: "Yellow Toy Duck",
    image: "/yellow-blue-crocheted-toy-duck.jpg",
    isNew: true,
    outOfStock: false,
  },
  {
    id: 6,
    name: "White Fabric Pouch",
    image: "/white-textured-fabric-pouch.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 7,
    name: "Black Backpack",
    image: "/black-fabric-backpack-with-straps.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 8,
    name: "Denim Clutch",
    image: "/blue-denim-fabric-clutch-bag.jpg",
    isNew: false,
    outOfStock: false,
  },
  {
    id: 9,
    name: "Tan Leather Bag",
    image: "/tan-woven-leather-shoulder-bag.jpg",
    isNew: false,
    outOfStock: false,
  },
]

export default function ProductGrid() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(id)) {
      newFavorites.delete(id)
    } else {
      newFavorites.add(id)
    }
    setFavorites(newFavorites)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {products.map((product) => (
        <article key={product.id} className="group" itemScope itemType="https://schema.org/Product">
          <meta itemProp="name" content={product.name} />
          <meta itemProp="description" content={`${product.name} - Handcrafted artisan product`} />

          {/* Product Image */}
          <div className="relative bg-gray-100 aspect-square mb-4 overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:opacity-90 transition-opacity"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 space-y-2">
              {product.isNew && (
                <span className="inline-block bg-gray-800 text-white text-xs font-semibold px-3 py-1">NEW PRODUCT</span>
              )}
              {product.outOfStock && (
                <span className="inline-block bg-gray-200 text-gray-800 text-xs font-semibold px-3 py-1">
                  OUT OF STOCK
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleFavorite(product.id)}
              className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
              aria-label={`Add ${product.name} to wishlist`}
            >
              <Heart size={20} className={favorites.has(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"} />
            </button>
          </div>

          {/* Product Info */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide mb-2">{product.name}</h2>
            <p className="text-xs text-gray-500 mb-3">
              <Link href="/login" className="underline hover:text-gray-700">
                Sign in
              </Link>{" "}
              or{" "}
              <Link href="/account" className="underline hover:text-gray-700">
                Create an account
              </Link>{" "}
              to see pricing
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
