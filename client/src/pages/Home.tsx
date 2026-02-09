import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { Link } from "wouter";
import { ArrowRight, Star, Shield, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  // Get top 3 featured products
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/hero-jewellery.jpg"
              alt="Luxury Jewellery"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
          
          <div className="relative h-full container mx-auto px-4 flex flex-col justify-center items-start text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 border border-white/30 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-6">
                New Collection 2024
              </span>
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                Timeless <br /> <span className="text-primary-foreground italic font-light">Elegance</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10 max-w-lg font-light leading-relaxed">
                Discover our hand-crafted collection of precious stones and metals, designed to illuminate your inner radiance.
              </p>
              
              <Link href="/collections">
                <Button 
                  size="lg" 
                  className="bg-white text-black hover:bg-primary hover:text-white rounded-none px-8 py-6 text-sm uppercase tracking-widest font-bold transition-all duration-300"
                >
                  Explore Collection
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase block mb-3">
                Curated Selection
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-medium text-foreground">
                Featured Masterpieces
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {featuredProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-16">
              <Link href="/collections">
                <Button variant="outline" className="group border-foreground/20 rounded-none px-8 py-6 hover:bg-foreground hover:text-background transition-all">
                  <span className="uppercase tracking-widest text-xs font-bold mr-2">View All Products</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Categories / Banner */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden">
              <div className="relative aspect-square md:aspect-auto h-[500px] overflow-hidden group">
                <img 
                  src="/images/gold-necklace.jpg" 
                  alt="Gold Collection" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="font-heading text-4xl text-white mb-4">Gold</h3>
                    <Link href="/collections?category=Gold">
                      <span className="inline-block text-white border-b border-white pb-1 uppercase text-xs tracking-widest cursor-pointer hover:text-primary hover:border-primary transition-colors">
                        Shop Gold
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square md:aspect-auto h-[500px] overflow-hidden group">
                <img 
                  src="/images/diamond-earrings.jpg" 
                  alt="Diamond Collection" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="font-heading text-4xl text-white mb-4">Diamonds</h3>
                    <Link href="/collections?category=Diamond">
                      <span className="inline-block text-white border-b border-white pb-1 uppercase text-xs tracking-widest cursor-pointer hover:text-primary hover:border-primary transition-colors">
                        Shop Diamonds
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl mb-3">Lifetime Warranty</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                  We stand by the quality of our craftsmanship with a comprehensive lifetime warranty on all pieces.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary">
                  <Truck className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl mb-3">Secure Shipping</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                  Fully insured, discreet, and secure global shipping to ensure your treasure arrives safely.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 text-primary">
                  <Star className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl mb-3">Ethically Sourced</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                  Conflict-free diamonds and responsibly sourced metals. Beauty without compromise.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
