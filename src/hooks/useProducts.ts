import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/data/products";
import { localProducts } from "@/data/products";

const fetchProducts = async (): Promise<Product[]> => {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("name");

    // If Supabase errors or returns empty, fall back to local data
    if (error || !data || data.length === 0) {
      return localProducts;
    }
    return data as Product[];
  } catch {
    // Network / auth errors — use local data so the shop always works
    return localProducts;
  }
};

export const useProducts = () => {
  const { data: products = [], isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return { products, isLoading, error };
};

export const useProduct = (id: string | undefined) => {
  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      if (!id) return null;
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("id", id)
          .single();

        if (error || !data) {
          return localProducts.find((p) => p.id === id) ?? null;
        }
        return data as Product;
      } catch {
        return localProducts.find((p) => p.id === id) ?? null;
      }
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });

  return { product: product ?? null, isLoading, error };
};
