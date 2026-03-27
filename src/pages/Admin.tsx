import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Loader2, Clock, CheckCircle2, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

interface OrderItem {
  product_id: string;
  product_name: string;
  product_image: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface AdminOrder {
  id: string;
  user_id: string;
  total_amount: number;
  status: string;
  payment_id: string | null;
  shipping_address: string | null;
  items: OrderItem[];
  created_at: string;
  profiles?: {
    name: string;
    email: string;
  };
}

const Admin = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate("/", { replace: true });
      return;
    }
    if (user && isAdmin) {
      fetchAllOrders();
    }
  }, [user, isAdmin, authLoading]);

  const fetchAllOrders = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("orders")
        .select(`
          *,
          profiles (name, email)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setOrders((data as AdminOrder[]) || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      toast.error("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus })
        .eq("id", orderId);

      if (error) throw error;

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      toast.success(`Order marked as ${newStatus}`);
    } catch (err: any) {
      console.error("Error updating order:", err);
      toast.error(err?.message || "Failed to update order.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) return null;

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const completedCount = orders.filter((o) => o.status === "completed").length;

  return (
    <div className="min-h-screen py-8 md:py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage all orders</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-4 shadow-card text-center">
            <p className="text-2xl font-bold font-heading">{orders.length}</p>
            <p className="text-xs text-muted-foreground">Total Orders</p>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-card text-center">
            <p className="text-2xl font-bold font-heading text-amber-500">{pendingCount}</p>
            <p className="text-xs text-muted-foreground">Pending</p>
          </div>
          <div className="bg-card rounded-2xl p-4 shadow-card text-center">
            <p className="text-2xl font-bold font-heading text-green-500">{completedCount}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-heading text-xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground">Orders will appear here once customers start placing them.</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-card rounded-2xl p-5 md:p-6 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                  <div>
                    <p className="font-heading font-semibold">
                      {order.profiles?.name || "Unknown Customer"}
                    </p>
                    <p className="text-xs text-muted-foreground">{order.profiles?.email || order.user_id}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(order.created_at).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {" • "}#{order.id.slice(0, 8)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {order.status === "pending" ? (
                      <button
                        onClick={() => updateOrderStatus(order.id, "completed")}
                        disabled={updatingId === order.id}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors disabled:opacity-50"
                      >
                        {updatingId === order.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        Mark Completed
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                      </span>
                    )}

                    {order.status === "completed" && (
                      <button
                        onClick={() => updateOrderStatus(order.id, "pending")}
                        disabled={updatingId === order.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors disabled:opacity-50"
                      >
                        <Clock className="w-3.5 h-3.5" /> Revert
                      </button>
                    )}
                  </div>
                </div>

                {order.shipping_address && (
                  <div className="bg-muted/50 rounded-xl p-3 mb-4 text-sm">
                    <span className="font-semibold text-foreground/80 block mb-1">Shipping Address:</span>
                    <p className="text-muted-foreground whitespace-pre-wrap">{order.shipping_address}</p>
                  </div>
                )}

                <div className="flex flex-col gap-2 mb-4">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img src={item.product_image} alt={item.product_name} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product_name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                      <span className="text-sm font-semibold">₹{item.subtotal}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="font-heading font-bold text-lg text-primary">₹{order.total_amount}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
