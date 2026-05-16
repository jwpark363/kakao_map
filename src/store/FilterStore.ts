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
  filterKeys: FilterKey[];
  sortKey: SortKey;
  tabKey: string;
  selectedId: string | null;
  setFilterKeys: (key: FilterKey) => void;
  setSortKey: (key: SortKey) => void;
  setTabKey: (key: TabKey) => void;
  setSelectedId: (id:string | null) => void;
}

export const useKeyStore = create<KeyState>((set) => ({
  filterKeys: ["under60","between60and80","between80and90","between90and100","stop"],
  sortKey: "all",
  tabKey: "measure",
  selectedId: "GAEUM",
  setFilterKeys: (key) => 
    set((state) => {
      console.log(key)
      if(key === "all") return {
        filterKeys:["under60","between60and80","between80and90","between90and100","stop"]
      }
      const exists = state.filterKeys.includes(key)
      return{
        filterKeys: exists
        ? state.filterKeys.filter((v) => v !== key)
        : [...state.filterKeys, key]
      }
    }),
  setSortKey: (key) => set({ sortKey: key }),
  setTabKey: (key) => set({ tabKey: key }),
  setSelectedId: (id) => set({ selectedId: id }),
}));