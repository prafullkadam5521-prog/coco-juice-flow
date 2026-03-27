import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";
import ProductCard from "@/components/ProductCard";
import { Leaf, Droplets, Apple, ArrowRight, Sparkles, Star, Loader2 } from "lucide-react";

const heroVideos = ["/videos/hero-1.mp4", "/videos/hero-2.mp4", "/videos/hero-3.mp4"];

const Home = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { products, isLoading } = useProducts();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % heroVideos.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentVideo]);

  return (
    <div className="overflow-hidden">
      {/* ─── Hero Section ─── */}
      <section className="relative h-[90vh] md:h-[95vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVideo}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={heroVideos[currentVideo]}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-foreground/10" />

        <div className="relative z-10 container mx-auto px-4 md:px-6 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-primary-foreground/90 text-sm font-medium">100% Natural • No Preservatives</span>
            </motion.div>

            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.95] mb-6">
              Fresh.
              <br />
              Natural.
              <br />
              <span className="text-secondary">Delicious.</span>
            </h1>

            <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-light">
              Pure fruit juice drinks crafted from the freshest ingredients. Every sip brings you closer to nature.
            </p>

            <div className="flex gap-4 flex-wrap">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 bg-gradient-hero text-primary-foreground px-8 py-4 rounded-2xl font-heading font-semibold text-lg shadow-button transition-all duration-300 hover:shadow-glow"
                >
                  Shop Now <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <a
                  href="#products"
                  className="inline-flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-2xl font-heading font-semibold text-lg transition-all duration-300 hover:bg-primary-foreground/20"
                >
                  Explore
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Video indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-3">
          {heroVideos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentVideo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentVideo ? "bg-primary-foreground w-10" : "bg-primary-foreground/30 w-5 hover:bg-primary-foreground/50"
              }`}
            />
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 right-8 z-10 hidden md:block"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-primary-foreground/50" />
          </div>
        </motion.div>
      </section>

      {/* ─── Marquee Strip ─── */}
      <div className="bg-gradient-hero py-4 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {Array(10).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-3 text-primary-foreground/90 font-heading font-medium text-sm tracking-widest uppercase">
              <Star className="w-3 h-3 fill-current" /> Fresh Juice
              <Star className="w-3 h-3 fill-current" /> Natural
              <Star className="w-3 h-3 fill-current" /> No Preservatives
              <Star className="w-3 h-3 fill-current" /> Cold Pressed
            </span>
          ))}
        </motion.div>
      </div>

      {/* ─── Featured Products ─── */}
      <section id="products" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-3">Our Collection</span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-5">
              Pick Your <span className="text-gradient-primary">Flavor</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto leading-relaxed">
              Handpicked fruits, cold-pressed to perfection. Every sip is a burst of nature's finest.
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-14"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-heading font-semibold text-primary text-lg px-6 py-3 rounded-2xl hover:bg-primary/5 transition-all duration-300"
              >
                View All Flavors <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── Benefits Section ─── */}
      <section className="py-20 md:py-32 bg-gradient-surface relative">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-3">Why Choose Us</span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold">
              The COCO <span className="text-gradient-primary">Promise</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Leaf, title: "100% Natural", desc: "No artificial colors, flavors, or preservatives. Just pure, honest fruit in every bottle.", gradient: "bg-gradient-hero" },
              { icon: Droplets, title: "Cold Pressed", desc: "Our slow cold-press process preserves every nutrient and delivers maximum flavor in each sip.", gradient: "bg-gradient-warm" },
              { icon: Apple, title: "Farm Fresh", desc: "We partner with trusted local farms to source the ripest, most flavorful fruits available.", gradient: "bg-gradient-hero-dark" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-8 md:p-10 text-center hover:glass-card-hover transition-all duration-500 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${item.gradient} flex items-center justify-center mx-auto mb-6 shadow-button group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Stats Strip ─── */}
      <section className="py-16 md:py-20 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "5+", label: "Flavors" },
              { number: "100%", label: "Natural" },
              { number: "50K+", label: "Happy Customers" },
              { number: "0", label: "Preservatives" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <span className="font-heading text-4xl md:text-5xl font-bold text-gradient-primary block mb-2">{stat.number}</span>
                <span className="text-muted-foreground text-sm font-medium uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(130_55%_28%_/_0.3),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(30_100%_60%_/_0.15),transparent_60%)]" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-[0.2em] mb-4">Don't Wait</span>
            <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              Ready to
              <br />
              <span className="text-secondary">Refresh?</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-md mx-auto mb-10 leading-relaxed">
              Order your favorite COCO juice today and taste the difference of real, fresh fruit.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 bg-primary-foreground text-primary px-10 py-4 rounded-2xl font-heading font-semibold text-lg transition-all duration-300 hover:bg-primary-foreground/90 shadow-card-hover"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
