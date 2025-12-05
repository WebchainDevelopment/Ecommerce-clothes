import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Star,
  Check,
  Truck,
  RefreshCw,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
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

const products: Product[] = [
  {
    id: "1",
    name: "Essential Cotton T-Shirt",
    brand: "ATELIER",
    description:
      "Crafted from premium 100% organic cotton, this essential t-shirt offers the perfect balance of comfort and style. Features a relaxed fit with a slightly dropped shoulder and ribbed neckline. The soft, breathable fabric makes it ideal for everyday wear, while the clean design ensures versatility in any wardrobe.",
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
    description:
      "An elegant silk blouse that transitions effortlessly from office to evening. Made from 100% mulberry silk with a subtle sheen, featuring delicate button detailing and a feminine draped silhouette. The breathable fabric ensures comfort while the luxurious material elevates any outfit.",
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
    description:
      "A masterfully tailored blazer crafted from premium Italian wool blend. Features a contemporary slim fit with structured shoulders and notched lapels. The fully lined interior ensures a polished finish, while the natural stretch provides comfort for all-day wear. A timeless investment piece.",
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
    description:
      "Expertly crafted from premium Japanese selvedge denim, these jeans offer exceptional durability and a beautiful natural fade over time. The modern slim fit sits at the natural waist with a tapered leg. Reinforced stitching and quality hardware ensure longevity.",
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
    description:
      "Indulge in the unparalleled softness of pure Mongolian cashmere. This crew neck sweater features a relaxed fit with ribbed cuffs and hem. The lightweight yet warm construction makes it perfect for layering. Each sweater is hand-finished for an impeccable look.",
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
    description:
      "A romantic midi dress featuring a delicate floral print on flowing viscose fabric. The flattering A-line silhouette and adjustable waist tie create a universally flattering shape. Perfect for special occasions or elevated everyday dressing.",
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
    description:
      "A must-have for warm weather, this shirt is crafted from 100% European linen. The relaxed fit and breathable fabric keep you cool, while the classic collar and button-front design maintain a refined aesthetic. Natural linen texture adds casual sophistication.",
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
    description:
      "A timeless investment piece crafted from luxurious Italian wool. This classic camel coat features a tailored silhouette, notched lapels, and a double-breasted front. The fully lined interior and high-quality construction ensure warmth and durability for years to come.",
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

const colorMap: Record<string, string> = {
  white: "#ffffff",
  black: "#000000",
  navy: "#1e3a5f",
  cream: "#f5f5dc",
  beige: "#d4c4a8",
  charcoal: "#36454f",
  gray: "#808080",
  grey: "#808080",
  blue: "#4169e1",
  indigo: "#4b0082",
};

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { addItem } = useCart();
  const { toast } = useToast();

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link href="/shop">Back to Shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        variant: "destructive",
      });
      return;
    }
    if (!selectedColor) {
      toast({
        title: "Please select a color",
        variant: "destructive",
      });
      return;
    }

    setIsAdding(true);
    setTimeout(() => {
      addItem({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: Number(product.price),
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
        quantity,
      });
      setIsAdding(false);
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      });
    }, 300);
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="pt-20" data-testid="page-product">
      <div className="max-w-screen-2xl mx-auto px-6 py-8">
        <nav className="flex items-center gap-2 text-sm mb-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <Link href="/shop" className="text-muted-foreground hover:text-foreground">
            Shop
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <Link
            href={`/shop?category=${product.category}`}
            className="text-muted-foreground hover:text-foreground capitalize"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <span className="truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <motion.div
              className="aspect-square rounded-md overflow-hidden bg-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-transparent"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-sm uppercase tracking-wide text-muted-foreground mb-2">
              {product.brand}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(Number(product.rating || 4.5))
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-border"
                    }`}
                  />
                ))}
                <span className="text-sm font-medium ml-1">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-center gap-3 mb-8">
              <p className="text-3xl font-bold">${Number(product.price).toFixed(2)}</p>
              {product.originalPrice &&
                Number(product.originalPrice) > Number(product.price) && (
                  <>
                    <p className="text-xl text-muted-foreground line-through">
                      ${Number(product.originalPrice).toFixed(2)}
                    </p>
                    <Badge variant="destructive">
                      -
                      {Math.round(
                        ((Number(product.originalPrice) - Number(product.price)) /
                          Number(product.originalPrice)) *
                          100
                      )}
                      %
                    </Badge>
                  </>
                )}
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium">
                    Size: <span className="text-muted-foreground">{selectedSize || "Select"}</span>
                  </p>
                  <button className="text-sm text-muted-foreground underline hover:text-foreground">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      size="lg"
                      onClick={() => setSelectedSize(size)}
                      data-testid={`button-size-${size}`}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-3">
                  Color:{" "}
                  <span className="text-muted-foreground">{selectedColor || "Select"}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedColor === color
                          ? "border-primary ring-2 ring-primary/30"
                          : "border-border hover:border-foreground/50"
                      }`}
                      style={{
                        backgroundColor: colorMap[color.toLowerCase()] || "#cccccc",
                      }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      data-testid={`button-color-${color.toLowerCase()}`}
                    >
                      {selectedColor === color && (
                        <Check
                          className={`w-5 h-5 ${
                            color.toLowerCase() === "white" ||
                            color.toLowerCase() === "cream" ||
                            color.toLowerCase() === "beige"
                              ? "text-black"
                              : "text-white"
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-3">Quantity</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-qty"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-qty"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <Button
                className="flex-1"
                size="lg"
                onClick={handleAddToCart}
                disabled={isAdding}
                data-testid="button-add-to-cart"
              >
                <AnimatePresence mode="wait">
                  {isAdding ? (
                    <motion.div
                      key="adding"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Added!
                    </motion.div>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      Add to Cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlisted(!isWishlisted)}
                data-testid="button-wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-destructive text-destructive" : ""}`}
                />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 py-6 border-y border-border mb-8">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="w-5 h-5 text-muted-foreground" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <RefreshCw className="w-5 h-5 text-muted-foreground" />
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                <span>2-Year Warranty</span>
              </div>
            </div>

            <div className="space-y-3">
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border text-sm font-medium">
                  Description
                  <ChevronDown className="w-4 h-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="py-4 text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </CollapsibleContent>
              </Collapsible>

              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border text-sm font-medium">
                  Shipping & Returns
                  <ChevronDown className="w-4 h-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="py-4 text-sm text-muted-foreground space-y-3">
                  <p>
                    Free standard shipping on all orders over $100. Orders ship within 1-2 business
                    days.
                  </p>
                  <p>
                    We offer free returns within 30 days of purchase. Items must be unworn with
                    original tags attached.
                  </p>
                </CollapsibleContent>
              </Collapsible>

              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full py-3 border-b border-border text-sm font-medium">
                  Care Instructions
                  <ChevronDown className="w-4 h-4" />
                </CollapsibleTrigger>
                <CollapsibleContent className="py-4 text-sm text-muted-foreground">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Machine wash cold with like colors</li>
                    <li>Do not bleach</li>
                    <li>Tumble dry low</li>
                    <li>Cool iron if needed</li>
                  </ul>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="font-serif text-2xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={(product) => setQuickViewProduct(product)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
