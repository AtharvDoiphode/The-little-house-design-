import type { Metadata } from "next";
import { CreameryClient } from "@/components/creamery/CreameryClient";

export const metadata: Metadata = {
  title: "The Creamery | THE LITTLE HOUSE Hyderabad",
  description:
    "Small-batch ice cream scoops, custom warm cookie sandwiches, and take-home creamery tubs churned fresh daily in Hyderabad.",
};

export default function CreameryPage() {
  return <CreameryClient />;
}
