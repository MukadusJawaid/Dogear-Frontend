import { dashboardContent } from "@/data";
import { fetchContent } from "@/lib/cms";
import type { DashboardContent } from "@/types";

export const getDashboardContent = (): Promise<DashboardContent> => fetchContent(dashboardContent);
