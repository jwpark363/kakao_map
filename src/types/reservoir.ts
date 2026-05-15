/** -----------------------------
 * Types
 * ------------------------------ */
export type ReservoirStatus = "normal" | "stop";

export interface ReservoirHistoryRow {
  no: number;
  measuredAt: string;
  waterLevel: number;
  waterRate: number;
  battery: number;
  solar: number;
  rainfall: number;
}

export interface ReservoirVideo {
  date: string;
  type: "youtube" | "image";
  src: string;
}

export interface ReservoirSpec {
  pointElevation: number; // 지점수(예: 표고)
  fullWaterLevel: number; // 만수위
  deadWaterLevel: number; // 사수위
  totalCapacity: number; // 총저수량
  effectiveCapacity: number; // 유효저수량
  basinArea: number; // 유역면적
  address: string; // 소재지
  office: string; // 관할지사
  table: {
    기준일자: string;
    기준일시: string;
    저수량_좌: string;
    저수량_우: string;
    저수위_좌: string;
    저수위_우: string;
    방류량_좌: string;
    방류량_우: string;
  };
}

export interface ReservoirDetail {
  storeIdLabel: string; // "지점 ID: ...."
  statusLabel: string; // 정상운영 / 운영중지
  standardCode: string;
  installationDate: string;

  measuredAt: string;
  waterLevel: number; // m
  waterRate: number; // %
  waterAmount: number; // ton
  battery: number; // V

  totalCapacity: number; // ton
  effectiveCapacity: number; // ton
  fullWaterLevel: number; // m
  deadWaterLevel: number; // m

  history: ReservoirHistoryRow[];
  videos: ReservoirVideo[];
  spec: ReservoirSpec;
}

export interface Reservoir {
  id: string;
  name: string;
  status: ReservoirStatus;
  measuredAt: string;
  waterLevel: number;
  waterRate: number;
  waterAmount: number;
  detail: ReservoirDetail;
}