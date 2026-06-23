import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names, resolving conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number as CNY currency. */
export function formatCNY(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);
}

/** Format an ISO date string as YYYY-MM-DD. */
export function formatDate(iso: string) {
  return iso.slice(0, 10);
}

/** Whole days from today until the given ISO date (negative = past). */
export function daysUntil(iso: string, today = "2026-06-23") {
  const a = new Date(today + "T00:00:00Z").getTime();
  const b = new Date(iso.slice(0, 10) + "T00:00:00Z").getTime();
  return Math.round((b - a) / 86400000);
}
