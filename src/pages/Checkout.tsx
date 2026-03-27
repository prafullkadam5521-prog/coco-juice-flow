import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { getProductImageUrl } from "@/data/products";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Package, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useState } from "react";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [address, setAddress] = useState("");

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please log in to place an order.");
      navigate("/login");
      return;
    }

    setPlacing(true);
    try {
      // Create order items snapshot
      const orderItems = items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        product_image: getProductImageUrl(item.product.image_url),
        price: item.product.price,
        quantity: item.quantity,
        subtotal: item.product.price * item.quantity,
      }));

      // Insert order
      const { error } = await supabase.from("orders").insert({
        user_id: user.id,
        total_amount: totalPrice,
        status: "pending",
        payment_id: null, // Ready for future Razorpay
        shipping_address: address, // New column
        items: orderItems,
      });

      if (error) throw error;

      // Clear cart
      await clearCart();

      toast.success("Order placed successfully! 🎉");
      navigate("/orders");
    } catch (err: any) {
      console.error("Order error:", err);
      toast.error(err?.message || "Failed to place order. Please try again.");
    } finally {
      setPlacing(false);
    }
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

        {!user && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6 text-center">
            <p className="text-amber-800 dark:text-amber-200 text-sm">
              Please <Link to="/login" className="font-semibold underline">log in</Link> to place your order.
            </p>
          </div>
        )}

        <form onSubmit={handlePlaceOrder}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card rounded-2xl p-6 shadow-card mb-6">
            <h2 className="font-heading text-lg font-semibold mb-4">Shipping Details</h2>
            <div className="flex flex-col gap-2">
              <label htmlFor="address" className="text-sm font-medium text-foreground/80">
                Delivery Address
              </label>
              <textarea
                id="address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your full delivery address..."
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm min-h-[100px] resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </motion.div>

          <button
            type="submit"
            disabled={placing || !user || !address.trim()}
            className="flex items-center justify-center gap-2 bg-primary text-primary-foreground w-full py-4 rounded-full font-heading font-semibold text-lg hover:opacity-90 transition-opacity shadow-button disabled:opacity-50"
          >
            {placing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Placing Order...
              </>
            ) : (
              <>
                <Package className="w-5 h-5" /> Place Order
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
