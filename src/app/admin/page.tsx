import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Staff / Admin Preview | THE LITTLE HOUSE Hyderabad",
  description:
    "Internal inventory and daily bake status controls for The Little House Hyderabad.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
