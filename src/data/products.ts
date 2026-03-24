import orangeJuice from "@/assets/orange-juice.png";
import strawberryJuice from "@/assets/strawberry-juice.png";
import mangoJuice from "@/assets/mango-juice.png";
import pineappleJuice from "@/assets/pineapple-juice.png";
import watermelonJuice from "@/assets/watermelon-juice.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  flavor: string;
  size: string;
  color: string;
}

export const products: Product[] = [
  {
    id: "orange-juice",
    name: "Fresh Orange Juice",
    price: 149,
    image: orangeJuice,
    description: "100% pure fresh orange juice. Natural & refreshing with no preservatives. Made from handpicked oranges for the perfect citrus burst.",
    flavor: "Orange",
    size: "330ml",
    color: "hsl(33, 100%, 58%)",
  },
  {
    id: "strawberry-juice",
    name: "Strawberry Juice Drink",
    price: 179,
    image: strawberryJuice,
    description: "Fresh & refreshing strawberry juice made from ripe, juicy strawberries. A sweet and tangy delight packed with natural goodness.",
    flavor: "Strawberry",
    size: "500ml",
    color: "hsl(340, 80%, 55%)",
  },
  {
    id: "mango-juice",
    name: "Mango Juice Drink",
    price: 169,
    image: mangoJuice,
    description: "Tropical mango juice drink made from the finest Alphonso mangoes. Fresh & refreshing with a rich, creamy tropical flavor.",
    flavor: "Mango",
    size: "500ml",
    color: "hsl(40, 95%, 55%)",
  },
  {
    id: "pineapple-juice",
    name: "Pineapple Juice Drink",
    price: 159,
    image: pineappleJuice,
    description: "Fresh & refreshing pineapple juice bursting with tropical sweetness. Made from sun-ripened pineapples for maximum flavor.",
    flavor: "Pineapple",
    size: "500ml",
    color: "hsl(50, 90%, 55%)",
  },
  {
    id: "watermelon-juice",
    name: "Watermelon Juice Drink",
    price: 159,
    image: watermelonJuice,
    description: "Cool & refreshing watermelon juice drink. The perfect summer refresher made from fresh watermelons with natural sweetness.",
    flavor: "Watermelon",
    size: "500ml",
    color: "hsl(0, 70%, 60%)",
  },
];
