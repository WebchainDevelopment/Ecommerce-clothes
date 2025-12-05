import { motion } from "framer-motion";
import { useParams, Link } from "wouter";
import { CheckCircle, Package, Truck, Home, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "@shared/schema";

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/orders", orderId],
    enabled: !!orderId && orderId !== "success",
  });

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen" data-testid="page-order-confirmation">
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 mx-auto flex items-center justify-center mb-8"
        >
          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-muted-foreground mb-2">
            Your order has been confirmed and will be shipped soon.
          </p>
          <p className="text-sm text-muted-foreground mb-2">
            Order number:{" "}
            <span className="font-mono font-medium text-foreground">
              #{orderId?.slice(0, 8).toUpperCase() || "ORD12345"}
            </span>
          </p>
          {order && (
            <p className="text-sm text-muted-foreground mb-8">
              Total: <span className="font-semibold text-foreground">${order.total}</span>
            </p>
          )}
          {!order && <div className="mb-4" />}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card border border-card-border rounded-md p-6 mb-8"
        >
          <h2 className="font-semibold mb-6">What's Next?</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium">Order Processing</p>
              <p className="text-xs text-muted-foreground">1-2 business days</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground hidden md:block" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Truck className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Shipping</p>
              <p className="text-xs text-muted-foreground">3-5 business days</p>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground hidden md:block" />
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Home className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Delivery</p>
              <p className="text-xs text-muted-foreground">At your door</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-4"
        >
          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your email address with order details and tracking
            information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/shop" data-testid="link-continue-shopping">
                Continue Shopping
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/" data-testid="link-back-home">
                Back to Home
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
