import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { addItem } = useCart();
  const { toast } = useToast();

  if (!product) return null;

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
      onClose();
    }, 300);
  };

  const colorMap: Record<string, string> = {
    white: "#ffffff",
    black: "#000000",
    navy: "#1e3a5f",
    cream: "#f5f5dc",
    beige: "#d4c4a8",
    charcoal: "#36454f",
    brown: "#8b4513",
    gray: "#808080",
    grey: "#808080",
    blue: "#4169e1",
    indigo: "#4b0082",
    gold: "#ffd700",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={onClose}
            data-testid="quickview-overlay"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl bg-background rounded-lg z-50 overflow-hidden"
            data-testid="quickview-modal"
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={onClose}
              data-testid="button-close-quickview"
            >
              <X className="w-5 h-5" />
            </Button>

            <div className="grid md:grid-cols-2 h-full max-h-[90vh] md:max-h-[600px]">
              <div className="relative aspect-square md:aspect-auto bg-accent">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.originalPrice &&
                  Number(product.originalPrice) > Number(product.price) && (
                    <Badge variant="destructive" className="absolute top-4 left-4">
                      Sale
                    </Badge>
                  )}
              </div>

              <div className="p-6 overflow-y-auto">
                <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
                  {product.brand}
                </p>
                <h2 className="font-serif text-2xl font-bold mb-2">{product.name}</h2>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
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
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.reviewCount || 0} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <p className="text-2xl font-bold">${Number(product.price).toFixed(2)}</p>
                  {product.originalPrice &&
                    Number(product.originalPrice) > Number(product.price) && (
                      <p className="text-lg text-muted-foreground line-through">
                        ${Number(product.originalPrice).toFixed(2)}
                      </p>
                    )}
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm font-medium mb-2">
                      Size: <span className="text-muted-foreground">{selectedSize || "Select"}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <Button
                          key={size}
                          variant={selectedSize === size ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedSize(size)}
                          data-testid={`button-size-${size}`}
                        >
                          {size}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">
                      Color:{" "}
                      <span className="text-muted-foreground">{selectedColor || "Select"}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedColor === color
                              ? "border-primary ring-2 ring-primary/30"
                              : "border-border"
                          }`}
                          style={{
                            backgroundColor: colorMap[color.toLowerCase()] || "#cccccc",
                          }}
                          onClick={() => setSelectedColor(color)}
                          title={color}
                          data-testid={`button-color-${color}`}
                        >
                          {selectedColor === color && (
                            <Check
                              className={`w-4 h-4 ${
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
                    <p className="text-sm font-medium mb-2">Quantity</p>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        data-testid="button-decrease-quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">{quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                        data-testid="button-increase-quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  data-testid="button-add-to-cart"
                >
                  {isAdding ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="w-5 h-5" />
                      Added!
                    </motion.div>
                  ) : (
                    "Add to Cart"
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
