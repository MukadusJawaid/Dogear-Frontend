import type { Metadata } from "next";
import { DashboardTemplate } from "@/components/templates";
import { getDashboardContent } from "@/services";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const content = await getDashboardContent();
  return <DashboardTemplate content={content} />;
}
