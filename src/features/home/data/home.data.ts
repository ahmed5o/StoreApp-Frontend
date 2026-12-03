import { ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";

import type { HomeCategory, HomeBenefit } from "@/features/home/types/home.types";

export const HOME_CATEGORIES: HomeCategory[] = [
  {
    title: "Explore Products",
    description: "Discover our complete collection.",
    to: "/products",
    icon: ShoppingBag,
    number: "01",
  },
  {
    title: "Your Cart",
    description: "Your favorite picks, all in one place.",
    to: "/cart",
    icon: ShoppingBag,
    number: "02",
  },
  {
    title: "Your Orders",
    description: "Keep track of your purchases.",
    to: "/orders",
    icon: Truck,
    number: "03",
  },
];

export const HOME_BENEFITS: HomeBenefit[] = [
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "A safe and reliable shopping experience.",
  },
  {
    icon: Truck,
    title: "Easy Delivery",
    description: "Convenient delivery right to your door.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "We are here whenever you need help.",
  },
];