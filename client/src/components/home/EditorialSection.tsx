import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import womenImage from "@assets/generated_images/women's_collection_showcase.png";
import menImage from "@assets/generated_images/men's_collection_showcase.png";

export function EditorialSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-screen-2xl mx-auto space-y-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Fashion that transcends seasons
            </h2>
            <div className="relative mb-6">
              <Quote className="absolute -top-2 -left-4 w-8 h-8 text-primary/20" />
              <p className="text-xl md:text-2xl text-muted-foreground italic pl-6">
                "We believe in creating pieces that become timeless staples in your wardrobe, not
                fleeting trends."
              </p>
            </div>
            <p className="text-muted-foreground mb-8">
              Every piece in our collection is designed with intention, crafted from premium
              materials, and built to last. We partner with sustainable manufacturers who share
              our commitment to quality and ethical production.
            </p>
            <Button variant="outline" asChild>
              <Link href="/about" data-testid="link-our-story">
                Our Story
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <div className="aspect-[4/5] rounded-md overflow-hidden">
              <img
                src={womenImage}
                alt="Fashion editorial"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[4/5] rounded-md overflow-hidden">
              <img
                src={menImage}
                alt="Men's collection"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              Craftsmanship
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 leading-tight">
              Attention to every detail
            </h2>
            <p className="text-muted-foreground mb-6">
              From the selection of fabrics to the final stitch, every step of our production
              process is guided by an unwavering commitment to excellence. Our artisans bring
              decades of experience to each piece they create.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Premium materials sourced responsibly",
                "Hand-finished details on every piece",
                "Quality control at every stage",
                "Sustainable packaging solutions",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Button variant="outline" asChild>
              <Link href="/sustainability" data-testid="link-sustainability">
                Sustainability
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
