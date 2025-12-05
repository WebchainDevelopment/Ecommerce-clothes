import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/ProductCard";
import { QuickViewModal } from "@/components/product/QuickViewModal";
import type { Product } from "@shared/schema";

import whiteTshirt from "@assets/generated_images/white_t-shirt_product_shot.png";
import blackBlouse from "@assets/generated_images/black_silk_blouse_product.png";
import navyBlazer from "@assets/generated_images/navy_blazer_product_shot.png";
import denimJeans from "@assets/generated_images/denim_jeans_product_shot.png";
import cashmere from "@assets/generated_images/cashmere_sweater_product_shot.png";
import floralDress from "@assets/generated_images/floral_midi_dress_product.png";
import linenShirt from "@assets/generated_images/linen_shirt_product_shot.png";
import woolCoat from "@assets/generated_images/wool_coat_product_shot.png";

const featuredProducts: Product[] = [
  {
    id: "1",
    name: "Essential Cotton T-Shirt",
    brand: "ATELIER",
    description: "Premium cotton t-shirt with a relaxed fit",
    price: "49.00",
    originalPrice: null,
    category: "women",
    subcategory: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"],
    images: [whiteTshirt],
    inStock: true,
    featured: true,
    rating: "4.8",
    reviewCount: 124,
  },
  {
    id: "2",
    name: "Silk Evening Blouse",
    brand: "ATELIER",
    description: "Elegant silk blouse perfect for evening occasions",
    price: "129.00",
    originalPrice: "169.00",
    category: "women",
    subcategory: "tops",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Navy", "Cream"],
    images: [blackBlouse],
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewCount: 87,
  },
  {
    id: "3",
    name: "Tailored Wool Blazer",
    brand: "ATELIER",
    description: "Classic tailored blazer in premium wool blend",
    price: "279.00",
    originalPrice: null,
    category: "men",
    subcategory: "jackets",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "Charcoal", "Black"],
    images: [navyBlazer],
    inStock: true,
    featured: true,
    rating: "4.7",
    reviewCount: 56,
  },
  {
    id: "4",
    name: "Premium Denim Jeans",
    brand: "ATELIER",
    description: "High-quality denim with the perfect fit",
    price: "149.00",
    originalPrice: null,
    category: "men",
    subcategory: "pants",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Indigo", "Black", "Blue"],
    images: [denimJeans],
    inStock: true,
    featured: false,
    rating: "4.6",
    reviewCount: 203,
  },
  {
    id: "5",
    name: "Cashmere Crew Sweater",
    brand: "ATELIER",
    description: "Luxuriously soft cashmere sweater",
    price: "199.00",
    originalPrice: "249.00",
    category: "women",
    subcategory: "knitwear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Cream", "Beige", "Gray"],
    images: [cashmere],
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewCount: 142,
  },
  {
    id: "6",
    name: "Floral Midi Dress",
    brand: "ATELIER",
    description: "Elegant midi dress with subtle floral pattern",
    price: "189.00",
    originalPrice: null,
    category: "women",
    subcategory: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Blue"],
    images: [floralDress],
    inStock: true,
    featured: true,
    rating: "4.8",
    reviewCount: 78,
  },
  {
    id: "7",
    name: "Linen Summer Shirt",
    brand: "ATELIER",
    description: "Breathable linen shirt for warm days",
    price: "89.00",
    originalPrice: null,
    category: "men",
    subcategory: "shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "White", "Blue"],
    images: [linenShirt],
    inStock: true,
    featured: false,
    rating: "4.5",
    reviewCount: 91,
  },
  {
    id: "8",
    name: "Camel Wool Coat",
    brand: "ATELIER",
    description: "Timeless wool coat in classic camel",
    price: "349.00",
    originalPrice: "449.00",
    category: "women",
    subcategory: "outerwear",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Beige", "Black", "Gray"],
    images: [woolCoat],
    inStock: true,
    featured: true,
    rating: "4.9",
    reviewCount: 65,
  },
];

export function FeaturedProducts() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-2">
              Trending Now
            </h2>
            <p className="text-muted-foreground">
              Our most popular pieces this season
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/shop" data-testid="link-view-all-products">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProductCard
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}

export { featuredProducts };
