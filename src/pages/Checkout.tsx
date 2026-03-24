import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard } from "lucide-react";

const Checkout = () => {
  const { items, totalPrice } = useCart();

  const handlePayment = () => {
    toast.info("Razorpay payment will be integrated once backend is set up. Stay tuned!");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-bold mb-4">Nothing to checkout</h2>
          <Link to="/shop" className="text-primary hover:underline">Go to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <Link to="/cart" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>
        <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl p-6 shadow-card mb-6">
          <h2 className="font-heading text-lg font-semibold mb-4">Order Summary</h2>
          <div className="flex flex-col gap-3 mb-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span>{item.product.name} × {item.quantity}</span>
                <span className="font-semibold">₹{item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4 flex justify-between">
            <span className="font-heading font-bold text-lg">Total</span>
            <span className="font-heading font-bold text-lg text-primary">₹{totalPrice}</span>
          </div>
        </motion.div>

        <button
          onClick={handlePayment}
          className="flex items-center justify-center gap-2 bg-primary text-primary-foreground w-full py-4 rounded-full font-heading font-semibold text-lg hover:opacity-90 transition-opacity shadow-button"
        >
          <CreditCard className="w-5 h-5" /> Pay with Razorpay
        </button>
      </div>
    </div>
  );
};

export default Checkout;
