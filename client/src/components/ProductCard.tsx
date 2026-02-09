import { Product } from "@/lib/data";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn("group cursor-pointer", className)}
      >
        <div className="relative overflow-hidden bg-secondary aspect-[3/4] mb-4 rounded-sm">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>
        
        <div className="text-center space-y-1">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            {product.category}
          </p>
          <h3 className="font-heading text-lg font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-muted-foreground font-medium">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
