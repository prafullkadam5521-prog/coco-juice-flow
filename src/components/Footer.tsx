import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { motion } from "framer-motion";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/cart", label: "Cart" },
  { to: "/orders", label: "Orders" },
];

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground relative overflow-hidden">
    {/* Decorative gradient */}
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    <div className="absolute top-0 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 md:px-6 py-16 md:py-20 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
        <div className="md:col-span-4">
          <img src={logo} alt="COCO" className="h-16 w-auto mb-5 brightness-200" />
          <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
            Fresh, natural juice drinks made from the finest fruits. No preservatives, just pure goodness in every bottle.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] mb-5 text-primary-foreground/80">Links</h4>
          <div className="flex flex-col gap-3">
            {footerLinks.map((l) => (
              <Link key={l.to} to={l.to} className="text-primary-foreground/50 hover:text-primary-foreground text-sm transition-colors duration-300">{l.label}</Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] mb-5 text-primary-foreground/80">Flavors</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/50">
            <span>🍊 Orange</span>
            <span>🍓 Strawberry</span>
            <span>🥭 Mango</span>
            <span>🍍 Pineapple</span>
            <span>🍉 Watermelon</span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-heading font-semibold text-sm uppercase tracking-[0.15em] mb-5 text-primary-foreground/80">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/50">
            <span>hello@cocodrinks.com</span>
            <span>+91 98765 43210</span>
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-primary-foreground/40 text-sm">© 2026 COCO Fresh Juice Drinks. All rights reserved.</p>
        <p className="text-primary-foreground/30 text-xs">Made with 🍃 and love</p>
      </div>
    </div>
  </footer>
);

export default Footer;
