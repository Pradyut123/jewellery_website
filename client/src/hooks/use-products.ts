// Since we are using static data for this "static" site requirement,
// this hook mimics a data fetching hook for consistency.
import { useQuery } from "@tanstack/react-query";
import { PRODUCTS, Product } from "@/lib/data";

// Simulate fetch delay
const fetchProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(PRODUCTS);
    }, 500);
  });
};

export function useProducts() {
  return useQuery({
    queryKey: ["/api/products"],
    queryFn: fetchProducts,
    // Since data is static, keep it fresh forever
    staleTime: Infinity,
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["/api/products", id],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 300));
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) throw new Error("Product not found");
      return product;
    },
    staleTime: Infinity,
  });
}
