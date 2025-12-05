import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const hasDiscount =
    product.originalPrice && Number(product.originalPrice) > Number(product.price);
  const discountPercentage = hasDiscount
    ? Math.round(
        ((Number(product.originalPrice) - Number(product.price)) /
          Number(product.originalPrice)) *
          100
      )
    : 0;

  return (
    <motion.div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      data-testid={`product-card-${product.id}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-md bg-accent">
        <Link href={`/product/${product.id}`}>
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.3 }}
          />
        </Link>

        {hasDiscount && (
          <Badge
            variant="destructive"
            className="absolute top-3 left-3"
          >
            -{discountPercentage}%
          </Badge>
        )}

        {product.featured && !hasDiscount && (
          <Badge className="absolute top-3 left-3">New</Badge>
        )}

        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 bg-background/80 backdrop-blur-sm ${
            isWishlisted ? "text-destructive" : ""
          }`}
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </Button>

        <motion.div
          className="absolute inset-x-0 bottom-0 p-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          transition={{ duration: 0.2 }}
          style={{ visibility: isHovered ? "visible" : "hidden" }}
        >
          <Button
            variant="secondary"
            className="w-full bg-background/90 backdrop-blur-sm"
            onClick={(e) => {
              e.preventDefault();
              onQuickView?.(product);
            }}
            data-testid={`button-quickview-${product.id}`}
          >
            <Eye className="w-4 h-4 mr-2" />
            Quick View
          </Button>
        </motion.div>
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {product.brand}
        </p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-sm hover:underline underline-offset-2 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <p className="font-semibold">${Number(product.price).toFixed(2)}</p>
          {hasDiscount && (
            <p className="text-sm text-muted-foreground line-through">
              ${Number(product.originalPrice).toFixed(2)}
            </p>
          )}
        </div>

        {product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-3 h-3 rounded-full border border-border"
                style={{
                  backgroundColor:
                    color.toLowerCase() === "white"
                      ? "#ffffff"
                      : color.toLowerCase() === "black"
                      ? "#000000"
                      : color.toLowerCase() === "navy"
                      ? "#1e3a5f"
                      : color.toLowerCase() === "cream"
                      ? "#f5f5dc"
                      : color.toLowerCase() === "beige"
                      ? "#d4c4a8"
                      : color.toLowerCase() === "charcoal"
                      ? "#36454f"
                      : color.toLowerCase() === "brown"
                      ? "#8b4513"
                      : color.toLowerCase() === "gray" || color.toLowerCase() === "grey"
                      ? "#808080"
                      : color.toLowerCase() === "blue"
                      ? "#4169e1"
                      : color.toLowerCase() === "indigo"
                      ? "#4b0082"
                      : color.toLowerCase() === "gold"
                      ? "#ffd700"
                      : "#cccccc",
                }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-muted-foreground">
                +{product.colors.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
