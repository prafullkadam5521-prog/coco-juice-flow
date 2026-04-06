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
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }
  if (imageUrl.startsWith("/")) {
    return imageUrl;
  }
  return `/images/${imageUrl}`;
};

/** Local fallback products — used when Supabase returns an empty list */
export const localProducts: Product[] = [
  {
    id: "1",
    name: "Mango Bliss",
    price: 79,
    image_url: "/images/mango.png",
    description: "Sweet, ripe Alphonso mangoes blended into a refreshing cold juice.",
    flavor: "Mango",
    size: "300 ml",
    color: "#FFA500",
  },
  {
    id: "2",
    name: "Orange Zing",
    price: 69,
    image_url: "/images/orange.png",
    description: "Freshly squeezed oranges packed with Vitamin C and natural goodness.",
    flavor: "Orange",
    size: "300 ml",
    color: "#FF8C00",
  },
  {
    id: "3",
    name: "Pineapple Punch",
    price: 74,
    image_url: "/images/pineapple.png",
    description: "Tropical pineapple juice with a tangy kick to brighten your day.",
    flavor: "Pineapple",
    size: "300 ml",
    color: "#FFD700",
  },
  {
    id: "4",
    name: "Strawberry Splash",
    price: 89,
    image_url: "/images/strawberry.png",
    description: "Luscious strawberries blended into a vibrant, berry-fresh delight.",
    flavor: "Strawberry",
    size: "300 ml",
    color: "#FF3366",
  },
  {
    id: "5",
    name: "Mixed Fiesta",
    price: 99,
    image_url: "/images/mixed.png",
    description: "A tropical medley of fruits for the ultimate flavour experience.",
    flavor: "Mixed",
    size: "300 ml",
    color: "#8B5CF6",
  },
];
