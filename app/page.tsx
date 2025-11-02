import type { Metadata } from "next"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ProductSection from "@/components/product-section"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Discover Our Products | Metta Muse",
  description:
    "Explore our collection of handcrafted products including bags, accessories, and artisan goods. Shop quality products with advanced filters and search functionality.",
  keywords: "handcrafted products, bags, accessories, artisan goods, marketplace",
  openGraph: {
    title: "Discover Our Products | Metta Muse",
    description: "Explore our collection of handcrafted products",
    type: "website",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductSection />
      <Footer />
    </main>
  )
}
