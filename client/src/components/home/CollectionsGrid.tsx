import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import womenImage from "@assets/generated_images/women's_collection_showcase.png";
import menImage from "@assets/generated_images/men's_collection_showcase.png";
import accessoriesImage from "@assets/generated_images/accessories_collection_showcase.png";

const collections = [
  {
    name: "Women",
    description: "Elegance redefined",
    image: womenImage,
    href: "/shop?category=women",
  },
  {
    name: "Men",
    description: "Contemporary classics",
    image: menImage,
    href: "/shop?category=men",
  },
  {
    name: "Accessories",
    description: "Finishing touches",
    image: accessoriesImage,
    href: "/shop?category=accessories",
  },
];

export function CollectionsGrid() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Shop by Collection
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Explore our carefully curated collections designed for every style and occasion.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                href={collection.href}
                className="group block relative aspect-[4/5] overflow-hidden rounded-md"
                data-testid={`link-collection-${collection.name.toLowerCase()}`}
              >
                <motion.img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">
                    {collection.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-4">{collection.description}</p>
                  <span className="inline-flex items-center gap-2 text-white text-sm font-medium group-hover:gap-3 transition-all">
                    Shop Now
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
