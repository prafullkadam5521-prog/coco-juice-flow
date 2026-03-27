import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const Shop = () => {
  const { products, isLoading, error } = useProducts();

  return (
    <div className="min-h-screen py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-14">
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-3">Our Collection</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4">
            All <span className="text-gradient-primary">Flavors</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">Pick your favorite COCO juice drink and enjoy nature's best.</p>
        </motion.div>

        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-destructive font-medium">Failed to load products. Please try again.</p>
          </div>
        )}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
