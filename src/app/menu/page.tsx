import type { Metadata } from "next";
import { MenuClient } from "@/components/menu/MenuClient";

export const metadata: Metadata = {
  title: "Menu | THE LITTLE HOUSE Hyderabad",
  description:
    "Explore small-batch cookies, specialty coffee, and artisan creamery scoops at The Little House in Hyderabad.",
};

export default function MenuPage() {
  return <MenuClient />;
}
