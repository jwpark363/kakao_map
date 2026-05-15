import styled, { css } from "styled-components";
import type { FilterKey, ReservoirStatus } from "../../types/reservoir";

export const Panel = styled.div<{ $active: boolean }>`
  display: ${({ $active }) => ($active ? "flex" : "none")};
  flex-direction: column;
  height: calc(100% - 80px); /* legend 높이만큼 */
  margin-top: 8px;
  overflow: hidden;
`;

export const StatusValue = styled.p<{ $status: ReservoirStatus }>`
  margin: 6px 0 0;
  font-size: 18px;
  font-weight: 800;
  ${({ $status }) =>
    $status === "stop"
      ? css`
          color: #ff3b30;
        `
      : css`
          color: #111;
        `}
`;

export const Content = styled.div`
  padding: 12px 16px 16px;
  overflow: auto;
`;

export const SideToggle = styled.button`
  position: fixed;
  top: 60px;
  left: 12px;
  width: 48px;
  height: 20px;
  border-radius: 14px;
  border: 1px solid #ececec;
  background: #dbd8d8;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  /* display: grid; */
  place-items: center;
  cursor: pointer;
`;

export const DetailHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

export const IconButton = styled.button`
  margin-left: auto;
  border: 1px solid #ececec;
  background: #fff;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  cursor: pointer;
  display: grid;
  place-items: center;
`;

export const TabList = styled.ul`
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  border-radius: 14px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
`;

export const Section = styled.section`
  display: grid;
  gap: 12px;
`;

export const MeasureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const WaterGaugeCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

export const GaugeTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 900;
`;

export const GaugeWrap = styled.div`
  display: grid;
  grid-template-columns: 52px 1fr 52px;
  gap: 10px;
  align-items: center;
`;

export const GaugeMin = styled.div`
  font-size: 12px;
  color: #666;
`;

export const GaugeMax = styled.div`
  font-size: 12px;
  color: #666;
  text-align: right;
`;

export const GaugeBar = styled.div`
  height: 170px;
  border-radius: 18px;
  background: linear-gradient(180deg, #f6f7f9 0%, #ffffff 100%);
  border: 1px solid #efefef;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
`;

export const GaugeFill = styled.div<{ $percent: number; $color: string }>`
  width: 100%;
  height: ${({ $percent }) => `${$percent}%`};
  background: ${({ $color }) =>
    `linear-gradient(180deg, ${$color} 0%, #0B6F98 100%)`};
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 8px;
`;

export const GaugePercent = styled.span`
  font-size: 12px;
  font-weight: 900;
  color: #fff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

export const GaugeCurrent = styled.p`
  margin: 10px 0 0;
  font-size: 13px;
  color: #111;

  b {
    font-weight: 900;
  }
`;

export const DataCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

export const DataList = styled.dl`
  margin: 0;
  display: grid;
  gap: 10px;
`;

export const DataRow = styled.div`
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 8px;
  align-items: center;

  dt {
    font-size: 12px;
    color: #666;
  }

  dd {
    margin: 0;
    font-size: 13px;
    font-weight: 800;
    color: #111;
    text-align: right;
  }
`;

export const ChartCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

export const ChartHeader = styled.div`
  font-size: 14px;
  font-weight: 900;
  margin-bottom: 10px;
`;

export const ChartPlaceholder = styled.div`
  height: 220px;
  border-radius: 16px;
  background: repeating-linear-gradient(
    45deg,
    #fafafa,
    #fafafa 10px,
    #f3f3f3 10px,
    #f3f3f3 20px
  );
  border: 1px dashed #e5e5e5;
  display: grid;
  place-items: center;
  color: #666;
  font-size: 13px;
`;

export const HistoryControls = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 12px;
  background: #fff;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
`;

export const ControlGroup = styled.div`
  display: grid;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 12px;
  color: #666;
  font-weight: 800;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    color: #666;
    font-weight: 800;
  }
`;

export const Input = styled.input`
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 13px;
  outline: none;
  background: #fff;
  min-width: 140px;
`;

export const ActionGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const SquareButton = styled.button<{ $active?: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  cursor: pointer;
`;

export const Split = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const Empty = styled.div`
  padding: 18px 10px;
  text-align: center;
  color: #777;
  font-weight: 800;
`;

export const CapacityControls = styled(HistoryControls)`
  justify-content: flex-start;
`;

export const Segmented = styled.div`
  border: 1px solid #e6e6e6;
  background: #fff;
  border-radius: 16px;
  padding: 4px;
  display: flex;
  gap: 4px;
`;

export const SegButton = styled.button<{ $active?: boolean }>`
  border: none;
  cursor: pointer;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 900;
  font-size: 13px;
  background: ${({ $active }) => ($active ? "#111" : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
`;

export const VideoGrid = styled.div`
  display: grid;
  gap: 12px;
`;

export const VideoCard = styled.figure`
  margin: 0;
  border: 1px solid #efefef;
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
`;

export const MediaWrap = styled.div`
  width: 100%;
  aspect-ratio: 16/9;
  background: #000;

  iframe,
  img {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    object-fit: cover;
  }
`;

export const MediaCaption = styled.figcaption`
  padding: 10px 12px;
  font-size: 12px;
  color: #666;
  font-weight: 800;
`;

export const SpecList = styled.dl`
  margin: 0;
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
  display: grid;
  gap: 10px;
`;

export const SpecItem = styled.div`
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 10px;
  align-items: baseline;

  dt {
    color: #666;
    font-size: 12px;
    font-weight: 900;
  }

  dd {
    margin: 0;
    font-size: 13px;
    font-weight: 800;
    color: #111;
  }
`;

export const LegendBox = styled.div<{ $collapsed: boolean }>`
  height: 68px;
  border-top: 1px solid #f0f0f0;
  background: #fff;
  padding: 10px 12px;
  overflow-x: auto;
  display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
`;

export const LegendList = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const LegendButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  border-radius: 999px;
  padding: 10px 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
`;


export const Header = styled.div`
  padding: 16px 16px 10px;
  border-bottom: 1px solid #f0f0f0;
`;

export const HeaderTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

export const SubTitle = styled.em`
  display: block;
  margin-top: 4px;
  font-style: normal;
  font-size: 14px;
  color: #666;
`;
export const InfoRow = styled.ul`
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

export const InfoBox = styled.li`
  border: 1px solid #efefef;
  border-radius: 16px;
  padding: 10px 10px;
  background: #fafafa;
`;

export const InfoLabel = styled.p`
  margin: 0;
  font-size: 12px;
  color: #666;
`;

export const InfoValue = styled.p`
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 800;
  color: #111;
`;

export const FilterBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const ChipList = styled.ul`
  margin: 0 12px;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 12px;
  /* flex-wrap: wrap; */
`;

export const ChipItem = styled.li``;

export const ChipLabel = styled.label`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  user-select: none;
`;

export const ChipInput = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

export const ColorChip = styled.span<{ $color: string; $size?: "big" | "normal" }>`
  width: ${({ $size }) => ($size === "big" ? "18px" : "10px")};
  height: ${({ $size }) => ($size === "big" ? "18px" : "10px")};
  border-radius: 999px;
  background: ${({ $color }) => $color};
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  display: inline-block;
`;

export const FilterRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const Select = styled.select`
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 4px 12px;
  font-size: 14px;
  outline: none;
  color: ${props => props.theme.textColor};
  background: ${props => props.theme.bgColor};
`;

export const TableCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 12px;
  overflow: hidden;
  color: ${props => props.theme.textColor};
  background: ${props => props.theme.bgColor};
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  th,
  td {
    padding: 12px 8px;
    border-bottom: 1px solid #f2f2f2;
    font-size: 12px;
    text-align: left;
    vertical-align: middle;
  }

  thead th {
    /* background: #fbfbfb; */
    background: ${props => props.theme.bgColor};
    font-weight: 800;
  }

  tbody tr:hover td {
    background: #fcfcff;
  }
`;

export const NameButton = styled.button`
  border: none;
  /* background: transparent; */
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: ${props => props.theme.textColor};
  background: ${props => props.theme.bgColor};
  font-weight: 800;
  cursor: pointer;
`;


export const ChipMeta: Record<
  Exclude<FilterKey, "all">,
  { label: string; color: string }
> = {
  under60: { label: "60% 미만", color: "#ff3b30" }, // red
  between60and80: { label: "60% 이상 80% 미만", color: "#ff9500" }, // orange
  between80and90: { label: "80% 이상 90% 미만", color: "#34c759" }, // green
  between90and100: { label: "90% 이상 100%", color: "#43BBEC" }, // skyblue
  stop: { label: "운영중지", color: "#111111" }, // black
};