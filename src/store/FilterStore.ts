import { create } from 'zustand';

export type FilterKey =
  | "all"
  | "under60"
  | "between60and80"
  | "between80and90"
  | "between90and100"
  | "stop";

export type SortKey =
  | "all"
  | "high"
  | "low";

export type TabKey = 
  | "measure"
  | "history"
  | "capacity"
  | "video"
  | "spec";

interface KeyState {
  filterKey: FilterKey;
  sortKey: SortKey;
  tabKey: string;
  setFilterKey: (key: FilterKey) => void;
  setSortKey: (key: SortKey) => void;
  setTabKey: (key: TabKey) => void;
}

export const useKeyStore = create<KeyState>((set) => ({
  filterKey: "all",
  sortKey: "all",
  tabKey: "measure",
  setFilterKey: (key) => set({ filterKey: key}),
  setSortKey: (key) => set({ sortKey: key }),
  setTabKey: (key) => set({ tabKey: key }),
}));