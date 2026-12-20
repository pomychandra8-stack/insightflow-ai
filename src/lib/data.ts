export interface ProjectItem {
  id: string;
  name: string;
  category: "Electronics" | "Apparel" | "Home" | "SaaS";
  status: "Active" | "Pending" | "Archived";
  revenue: number;
  updatedAt: string;
}

export const INITIAL_ITEMS: ProjectItem[] = [
  { id: "1", name: "Smart Watch Campaign", category: "Electronics", status: "Active", revenue: 12450, updatedAt: "2026-12-18" },
  { id: "2", name: "Winter Cape Collection", category: "Apparel", status: "Active", revenue: 8900, updatedAt: "2026-12-17" },
  { id: "3", name: "Scented Candle Set", category: "Home", status: "Pending", revenue: 3200, updatedAt: "2026-12-15" },
  { id: "4", name: "Analytics Pro Plan", category: "SaaS", status: "Active", revenue: 19400, updatedAt: "2026-12-19" },
  { id: "5", name: "Minimalist Desk Lamp", category: "Home", status: "Archived", revenue: 1850, updatedAt: "2026-12-10" },
  { id: "6", name: "Wireless Earbuds Launch", category: "Electronics", status: "Pending", revenue: 6700, updatedAt: "2026-12-16" },
];

export const REVENUE_CHART_DATA = [
  { month: "Jul", revenue: 22000 },
  { month: "Aug", revenue: 28500 },
  { month: "Sep", revenue: 26000 },
  { month: "Oct", revenue: 34000 },
  { month: "Nov", revenue: 41200 },
  { month: "Dec", revenue: 48900 },
];