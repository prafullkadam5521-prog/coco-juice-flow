import { motion } from "framer-motion";
import { Package } from "lucide-react";
import { Link } from "react-router-dom";

const Orders = () => (
  <div className="min-h-screen py-8 md:py-16">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="font-heading text-3xl md:text-4xl font-bold mb-8">Your Orders</h1>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
        <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h2 className="font-heading text-xl font-bold mb-2">No orders yet</h2>
        <p className="text-muted-foreground mb-6">Once you place an order, it'll show up here.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-heading font-semibold hover:opacity-90 shadow-button">
          Start Shopping
        </Link>
      </motion.div>
    </div>
  </div>
);

export default Orders;
