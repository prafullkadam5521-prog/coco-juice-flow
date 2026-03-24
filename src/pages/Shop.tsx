import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";

const Shop = () => (
  <div className="min-h-screen py-12 md:py-20">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">All Flavors</h1>
        <p className="text-muted-foreground text-lg">Pick your favorite COCO juice drink</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  </div>
);

export default Shop;
