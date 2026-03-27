import { useCart } from "@/context/CartContext";
import { getProductImageUrl } from "@/data/products";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, ArrowLeft } from "lucide-react";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="w-24 h-24 rounded-3xl bg-muted flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="font-heading text-2xl font-bold mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8 max-w-sm">Add some fresh juice to get started on your wellness journey!</p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-gradient-hero text-primary-foreground px-8 py-3.5 rounded-2xl font-heading font-semibold shadow-button hover:shadow-glow transition-all">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 font-medium group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Continue Shopping
          </Link>
        </motion.div>
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Your Cart</h1>

        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50, height: 0, marginBottom: 0 }}
                className="glass-card rounded-2xl p-4 md:p-5 flex gap-4 items-center"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={getProductImageUrl(item.product.image_url)} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-foreground truncate">{item.product.name}</h3>
                  {item.product.size && <p className="text-muted-foreground text-sm">{item.product.size}</p>}
                  <p className="font-heading font-bold text-gradient-primary text-lg mt-1">₹{item.product.price * item.quantity}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center border border-border rounded-xl bg-muted/50">
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-2 hover:bg-muted rounded-l-xl transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-semibold font-heading select-none">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-2 hover:bg-muted rounded-r-xl transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.product.id)} className="p-2.5 text-destructive hover:bg-destructive/10 rounded-xl transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div layout className="glass-card rounded-3xl p-6 md:p-8 mt-6">
          <div className="flex justify-between items-center mb-6">
            <span className="text-muted-foreground font-medium">Subtotal</span>
            <span className="font-heading font-bold text-2xl text-gradient-primary">₹{totalPrice}</span>
          </div>
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Link
              to="/checkout"
              className="flex items-center justify-center gap-3 bg-gradient-hero text-primary-foreground w-full py-4 rounded-2xl font-heading font-semibold text-lg shadow-button hover:shadow-glow transition-all duration-300"
            >
              Checkout <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;
