import {
  type User,
  type InsertUser,
  type Product,
  type InsertProduct,
  type Order,
  type InsertOrder,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByEmail(email: string): Promise<Order[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.orders = new Map();

    this.seedProducts();
  }

  private seedProducts() {
    const initialProducts: Product[] = [
      {
        id: "1",
        name: "Essential Cotton T-Shirt",
        brand: "ATELIER",
        description:
          "Crafted from premium 100% organic cotton, this essential t-shirt offers the perfect balance of comfort and style. Features a relaxed fit with a slightly dropped shoulder and ribbed neckline.",
        price: "49.00",
        originalPrice: null,
        category: "women",
        subcategory: "tops",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Gray"],
        images: ["/api/images/white-tshirt"],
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
          "An elegant silk blouse that transitions effortlessly from office to evening. Made from 100% mulberry silk with a subtle sheen.",
        price: "129.00",
        originalPrice: "169.00",
        category: "women",
        subcategory: "tops",
        sizes: ["XS", "S", "M", "L"],
        colors: ["Black", "Navy", "Cream"],
        images: ["/api/images/black-blouse"],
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
          "A masterfully tailored blazer crafted from premium Italian wool blend. Features a contemporary slim fit with structured shoulders.",
        price: "279.00",
        originalPrice: null,
        category: "men",
        subcategory: "jackets",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Navy", "Charcoal", "Black"],
        images: ["/api/images/navy-blazer"],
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
          "Expertly crafted from premium Japanese selvedge denim. The modern slim fit sits at the natural waist with a tapered leg.",
        price: "149.00",
        originalPrice: null,
        category: "men",
        subcategory: "pants",
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Indigo", "Black", "Blue"],
        images: ["/api/images/denim-jeans"],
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
          "Indulge in the unparalleled softness of pure Mongolian cashmere. This crew neck sweater features a relaxed fit.",
        price: "199.00",
        originalPrice: "249.00",
        category: "women",
        subcategory: "knitwear",
        sizes: ["XS", "S", "M", "L"],
        colors: ["Cream", "Beige", "Gray"],
        images: ["/api/images/cashmere-sweater"],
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
          "A romantic midi dress featuring a delicate floral print on flowing viscose fabric.",
        price: "189.00",
        originalPrice: null,
        category: "women",
        subcategory: "dresses",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Cream", "Blue"],
        images: ["/api/images/floral-dress"],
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
          "A must-have for warm weather, this shirt is crafted from 100% European linen.",
        price: "89.00",
        originalPrice: null,
        category: "men",
        subcategory: "shirts",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Beige", "White", "Blue"],
        images: ["/api/images/linen-shirt"],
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
          "A timeless investment piece crafted from luxurious Italian wool. Classic camel coat with tailored silhouette.",
        price: "349.00",
        originalPrice: "449.00",
        category: "women",
        subcategory: "outerwear",
        sizes: ["XS", "S", "M", "L"],
        colors: ["Beige", "Black", "Gray"],
        images: ["/api/images/wool-coat"],
        inStock: true,
        featured: true,
        rating: "4.9",
        reviewCount: 65,
      },
      {
        id: "9",
        name: "Italian Leather Belt",
        brand: "ATELIER",
        description:
          "Handcrafted leather belt with silver buckle. Made from premium Italian leather.",
        price: "79.00",
        originalPrice: null,
        category: "accessories",
        subcategory: "belts",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Brown", "Black"],
        images: ["/api/images/leather-belt"],
        inStock: true,
        featured: false,
        rating: "4.7",
        reviewCount: 89,
      },
      {
        id: "10",
        name: "Aviator Sunglasses",
        brand: "ATELIER",
        description:
          "Classic aviator sunglasses with gold frame. UV protection and premium lenses.",
        price: "159.00",
        originalPrice: "199.00",
        category: "accessories",
        subcategory: "eyewear",
        sizes: ["One Size"],
        colors: ["Gold", "Silver"],
        images: ["/api/images/sunglasses"],
        inStock: true,
        featured: true,
        rating: "4.8",
        reviewCount: 156,
      },
    ];

    initialProducts.forEach((product) => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category.toLowerCase() === category.toLowerCase()
    );
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter((product) => product.featured);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { ...insertOrder, id };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByEmail(email: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.customerEmail.toLowerCase() === email.toLowerCase()
    );
  }
}

export const storage = new MemStorage();
