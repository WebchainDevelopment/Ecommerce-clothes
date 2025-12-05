import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const { category, featured } = req.query;
      
      let products;
      if (category && typeof category === "string") {
        products = await storage.getProductsByCategory(category);
      } else if (featured === "true") {
        products = await storage.getFeaturedProducts();
      } else {
        products = await storage.getAllProducts();
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderSchema = z.object({
        customerEmail: z.string().email(),
        customerName: z.string().min(1),
        shippingAddress: z.object({
          firstName: z.string(),
          lastName: z.string(),
          address: z.string(),
          apartment: z.string().optional(),
          city: z.string(),
          state: z.string(),
          zipCode: z.string(),
          country: z.string(),
          phone: z.string(),
        }),
        items: z.array(z.object({
          productId: z.string(),
          name: z.string(),
          brand: z.string(),
          price: z.number(),
          image: z.string(),
          size: z.string(),
          color: z.string(),
          quantity: z.number(),
        })),
        subtotal: z.string(),
        shipping: z.string(),
        total: z.string(),
        status: z.string().default("pending"),
      });

      const validatedData = orderSchema.parse(req.body);
      
      const order = await storage.createOrder({
        customerEmail: validatedData.customerEmail,
        customerName: validatedData.customerName,
        shippingAddress: validatedData.shippingAddress,
        items: validatedData.items,
        subtotal: validatedData.subtotal,
        shipping: validatedData.shipping,
        total: validatedData.total,
        status: validatedData.status,
        stripePaymentIntentId: null,
      });
      
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid order data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  return httpServer;
}
