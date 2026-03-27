import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Product, getProductImageUrl } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Plus } from "lucide-react";
import { toast } from "sonner";

const ProductCard = ({ product, index = 0 }: { product: Product; index?: number }) => {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      icon: "🧃",
    });
  };

  const imageUrl = getProductImageUrl(product.image_url);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative bg-card rounded-3xl overflow-hidden shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2">
          {/* Image container with gradient overlay */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Floating add button */}
            <motion.button
              onClick={handleAdd}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-3 right-3 w-12 h-12 rounded-2xl bg-card/90 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400 shadow-card-hover hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="w-5 h-5" />
            </motion.button>

            {/* Size badge */}
            {product.size && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-card/80 backdrop-blur-md text-xs font-semibold text-foreground/80">
                {product.size}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-5 md:p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
              {product.name}
            </h3>
            <p className="text-muted-foreground text-sm mb-4 line-clamp-1">{product.description}</p>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-heading text-2xl font-bold text-gradient-primary">₹{product.price}</span>
              </div>
              <motion.button
                onClick={handleAdd}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-hero text-primary-foreground px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-button hover:shadow-glow"
              >
                <ShoppingCart className="w-4 h-4" />
                Add
              </motion.button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
