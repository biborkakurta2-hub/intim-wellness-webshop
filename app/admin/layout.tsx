import type { Metadata } from "next";
import { AdminDashboardLayout } from "@/components/admin/AdminDashboardLayout";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/**
 * Admin area shell. Demo only: production must wrap this in authentication
 * (e.g. NextAuth) and role-based authorization before exposing any mutation.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
