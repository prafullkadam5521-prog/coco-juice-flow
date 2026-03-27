import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, X, LogOut, Shield } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, profile, isAdmin, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    setMenuOpen(false);
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    ...(user ? [{ to: "/orders", label: "Orders" }] : []),
    ...(isAdmin ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card/70 backdrop-blur-2xl border-b border-border/40">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="COCO Fresh Juice" className="h-11 md:h-14 w-auto transition-transform duration-300 group-hover:scale-105" />
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative px-5 py-2 font-heading text-sm font-medium tracking-wide text-foreground/70 hover:text-primary transition-colors duration-300 rounded-full hover:bg-primary/5"
            >
              {link.label === "Admin" && <Shield className="w-3.5 h-3.5 inline mr-1" />}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Link to="/cart" className="relative p-2.5 rounded-full hover:bg-primary/5 transition-all duration-300 group">
            <ShoppingCart className="w-5 h-5 text-foreground/70 group-hover:text-primary transition-colors" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center animate-bounce-in"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Desktop auth buttons */}
          {user ? (
            <div className="hidden md:flex items-center gap-1">
              <span className="px-3 py-1.5 text-sm font-medium text-foreground/70 truncate max-w-[120px]">
                {profile?.name || user.email?.split("@")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="p-2.5 rounded-full hover:bg-destructive/10 transition-all duration-300 group"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-foreground/70 group-hover:text-destructive transition-colors" />
              </button>
            </div>
          ) : (
            <Link to="/login" className="hidden md:flex p-2.5 rounded-full hover:bg-primary/5 transition-all duration-300 group">
              <User className="w-5 h-5 text-foreground/70 group-hover:text-primary transition-colors" />
            </Link>
          )}

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2.5 rounded-full hover:bg-primary/5 transition-colors">
            <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-card/90 backdrop-blur-2xl border-b border-border/40"
          >
            <div className="px-4 py-6 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block font-heading text-base font-medium text-foreground/80 hover:text-primary py-3 px-4 rounded-xl hover:bg-primary/5 transition-all"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile auth */}
              {user ? (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: navLinks.length * 0.05 }}>
                  <div className="border-t border-border/40 mt-2 pt-2">
                    <span className="block px-4 py-2 text-sm text-muted-foreground">{profile?.name || user.email}</span>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full font-heading text-base font-medium text-destructive py-3 px-4 rounded-xl hover:bg-destructive/5 transition-all"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: navLinks.length * 0.05 }}>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="block font-heading text-base font-medium text-foreground/80 hover:text-primary py-3 px-4 rounded-xl hover:bg-primary/5 transition-all"
                  >
                    Login
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
