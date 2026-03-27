// Product type definition matching the Supabase products table schema
export interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  description: string;
  flavor?: string;
  size?: string;
  color?: string;
}

/**
 * Resolves a product image URL.
 * If image_url is a full URL, returns it as-is.
 * If it's just a filename, serves from the local /images/ folder.
 */
export const getProductImageUrl = (imageUrl: string): string => {
  if (!imageUrl) return "/placeholder.svg";
  // If already a full URL, return as-is
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }
  // If starts with /, it's already a path
  if (imageUrl.startsWith("/")) {
    return imageUrl;
  }
  // Bare filename — serve from local /images/ folder
  return `/images/${imageUrl}`;
};
