export type LegendKey =
  | "all"
  | "under60"
  | "between60and80"
  | "between80and90"
  | "between90and100"
  | "stop";

export interface LegendItem {
  key: LegendKey;
  label: string;
  color: string;
}

export const LegendList: LegendItem[] =[
    {key:"all", label: "전체", color: "#ff3b30" }, // red,
    {key:"under60", label: "60% 미만", color: "#ef4444" }, // red
    {key:"between60and80", label: "60% 이상 80% 미만", color: "#ff9500" }, // orange
    {key:"between80and90", label: "80% 이상 90% 미만", color: "#34c759" }, // green
    {key:"between90and100", label: "90% 이상 100%", color: "#43BBEC" }, // skyblue
    {key:"stop", label: "운영중지", color: "#111111" }, // black
]

export const getLegendColor = (key:LegendKey) => LegendList.filter( item => item.key === key)[0].color;