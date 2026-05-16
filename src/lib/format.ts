import type { FilterKey, ReservoirStatus } from "../types/reservoir";

export function rateToFilterKey(rate: number, status: ReservoirStatus): FilterKey {
  if (status === "stop") return "stop";
  if (rate < 60) return "under60";
  if (rate < 80) return "between60and80";
  if (rate < 90) return "between80and90";
  return "between90and100";
}

export function formatNumber(n: number) {
  if(n) return n.toLocaleString("ko-KR");
  return 0
}

export function formatFloat(n: number, digits = 1) {
  if(n)  return n.toLocaleString("ko-KR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return 0
}