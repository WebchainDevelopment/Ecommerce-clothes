import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Heart, ShoppingBag, Menu, X, Sun, Moon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart-context";
import { useTheme } from "@/lib/theme-context";
import { Badge } from "@/components/ui/badge";

const categories = [
  {
    name: "Women",
    href: "/shop?category=women",
    subcategories: ["Dresses", "Tops", "Bottoms", "Outerwear", "Accessories"],
  },
  {
    name: "Men",
    href: "/shop?category=men",
    subcategories: ["Shirts", "Pants", "Jackets", "Accessories", "Suits"],
  },
  {
    name: "Accessories",
    href: "/shop?category=accessories",
    subcategories: ["Bags", "Jewelry", "Sunglasses", "Belts", "Watches"],
  },
  {
    name: "Sale",
    href: "/shop?sale=true",
    subcategories: [],
  },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [location] = useLocation();
  const { itemCount, setIsCartOpen } = useCart();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveCategory(null);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-screen-2xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20 gap-4">
            <div className="flex items-center gap-8">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(true)}
                data-testid="button-mobile-menu"
              >
                <Menu className="w-5 h-5" />
              </Button>

              <Link href="/" data-testid="link-logo">
                <h1 className="text-xl md:text-2xl font-serif font-bold tracking-tight">
                  ATELIER
                </h1>
              </Link>
            </div>

            <div className="hidden md:flex items-center justify-center gap-8">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="relative"
                  onMouseEnter={() => setActiveCategory(category.name)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <Link
                    href={category.href}
                    className={`text-sm font-medium uppercase tracking-wide flex items-center gap-1 py-2 transition-colors ${
                      category.name === "Sale"
                        ? "text-destructive"
                        : "text-foreground/80 hover:text-foreground"
                    }`}
                    data-testid={`link-nav-${category.name.toLowerCase()}`}
                  >
                    {category.name}
                    {category.subcategories.length > 0 && (
                      <ChevronDown className="w-3 h-3" />
                    )}
                  </Link>

                  <AnimatePresence>
                    {activeCategory === category.name && category.subcategories.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 pt-2"
                      >
                        <div className="bg-card border border-card-border rounded-md shadow-lg py-2 min-w-[180px]">
                          {category.subcategories.map((sub) => (
                            <Link
                              key={sub}
                              href={`${category.href}&subcategory=${sub.toLowerCase()}`}
                              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                              data-testid={`link-sub-${sub.toLowerCase()}`}
                            >
                              {sub}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                data-testid="button-search"
              >
                <Search className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
                data-testid="button-account"
              >
                <User className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
                data-testid="button-wishlist"
              >
                <Heart className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setIsCartOpen(true)}
                data-testid="button-cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </div>
          </div>

          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="pb-4"
              >
                <div className="relative max-w-xl mx-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search for products..."
                    className="pl-10 h-11"
                    autoFocus
                    data-testid="input-search"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-background z-50 md:hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-serif font-bold text-lg">Menu</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid="button-close-menu"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-4 space-y-6">
                {categories.map((category) => (
                  <div key={category.name} className="space-y-2">
                    <Link
                      href={category.href}
                      className={`block text-lg font-medium ${
                        category.name === "Sale" ? "text-destructive" : ""
                      }`}
                      data-testid={`link-mobile-${category.name.toLowerCase()}`}
                    >
                      {category.name}
                    </Link>
                    {category.subcategories.length > 0 && (
                      <div className="pl-4 space-y-2">
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub}
                            href={`${category.href}&subcategory=${sub.toLowerCase()}`}
                            className="block text-sm text-muted-foreground"
                            data-testid={`link-mobile-sub-${sub.toLowerCase()}`}
                          >
                            {sub}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4 border-t border-border space-y-4">
                  <Link
                    href="/account"
                    className="flex items-center gap-3 text-sm"
                    data-testid="link-mobile-account"
                  >
                    <User className="w-5 h-5" /> Account
                  </Link>
                  <Link
                    href="/wishlist"
                    className="flex items-center gap-3 text-sm"
                    data-testid="link-mobile-wishlist"
                  >
                    <Heart className="w-5 h-5" /> Wishlist
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
