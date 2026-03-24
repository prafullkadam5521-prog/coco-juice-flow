import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <img src={logo} alt="COCO" className="h-16 w-auto mb-4 brightness-200" />
          <p className="text-primary-foreground/70 text-sm leading-relaxed">
            Fresh, natural juice drinks made from the finest fruits. No preservatives, just pure goodness.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[{ to: "/", label: "Home" }, { to: "/shop", label: "Shop" }, { to: "/cart", label: "Cart" }, { to: "/orders", label: "Orders" }].map((l) => (
              <Link key={l.to} to={l.to} className="text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Flavors</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>Orange</span><span>Strawberry</span><span>Mango</span><span>Pineapple</span><span>Watermelon</span>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-lg mb-4">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>hello@cocodrinks.com</span>
            <span>+91 98765 43210</span>
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-primary-foreground/50 text-sm">
        © 2026 COCO Fresh Juice Drinks. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
