import { useParams, Link } from "react-router-dom";
import { useProduct } from "@/hooks/useProducts";
import { getProductImageUrl } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Minus, Plus, ArrowLeft, Leaf, Droplets, Apple, Loader2 } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const { product, isLoading } = useProduct(id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/shop" className="text-primary hover:underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const imageUrl = getProductImageUrl(product.image_url);

  const handleAdd = () => {
    addToCart(product, qty);
    toast.success(`${qty}x ${product.name} added to cart!`, { icon: "🧃" });
  };

  return (
    <div className="min-h-screen py-8 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors font-medium group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Shop
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative rounded-3xl overflow-hidden shadow-card-hover"
          >
            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col"
          >
            {(product.flavor || product.size) && (
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-secondary uppercase tracking-[0.15em] mb-3">
                {[product.flavor, product.size].filter(Boolean).join(" • ")}
              </span>
            )}
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-5 leading-tight">{product.name}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            <div className="flex gap-4 mb-8">
              {[
                { icon: Leaf, label: "Natural" },
                { icon: Droplets, label: "Cold Pressed" },
                { icon: Apple, label: "Fresh" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-muted text-sm font-medium text-muted-foreground">
                  <f.icon className="w-4 h-4 text-primary" />
                  {f.label}
                </div>
              ))}
            </div>

            <p className="font-heading text-4xl font-bold text-gradient-primary mb-8">₹{product.price}</p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-border rounded-2xl bg-muted/50">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3.5 hover:bg-muted rounded-l-2xl transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-heading font-semibold text-lg select-none">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="p-3.5 hover:bg-muted rounded-r-2xl transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <motion.button
              onClick={handleAdd}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-gradient-hero text-primary-foreground px-8 py-4 rounded-2xl font-heading font-semibold text-lg shadow-button transition-all duration-300 hover:shadow-glow w-full lg:w-auto"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart — ₹{product.price * qty}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
