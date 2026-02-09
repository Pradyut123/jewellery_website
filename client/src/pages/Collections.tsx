import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PRODUCTS, Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function Collections() {
  const [location] = useLocation();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);

  // Parse query params for category filter
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const categoryParam = searchParams.get("category");
    
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [location]);

  // Filter products when category changes
  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredProducts(PRODUCTS);
    } else {
      setFilteredProducts(PRODUCTS.filter(p => p.category === activeCategory));
    }
  }, [activeCategory]);

  const categories = ["All", "Gold", "Silver", "Diamond"];

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />

      <main className="flex-grow pt-10 pb-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-heading text-4xl md:text-5xl font-medium mb-6">Our Collections</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse range of handcrafted jewellery, from classic gold staples to breathtaking diamond statement pieces.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  // Update URL without refresh (optional UX enhancement)
                  const url = new URL(window.location.href);
                  if (cat === "All") url.searchParams.delete("category");
                  else url.searchParams.set("category", cat);
                  window.history.pushState({}, "", url);
                }}
                className={cn(
                  "text-sm uppercase tracking-widest px-4 py-2 transition-all border-b-2",
                  activeCategory === cat
                    ? "border-primary text-primary font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
