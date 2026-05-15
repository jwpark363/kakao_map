import React from "react";
import styled, { css } from "styled-components";
import { Filter, MinusCircle } from "lucide-react";

export type LegendFilterKey =
  | "all"
  | "under60"
  | "between60and80"
  | "between80and90"
  | "between90and100"
  | "stop";

type ChipColor = "red" | "orange" | "green" | "skyblue" | "black";

export interface LegendFilterItem {
  key: LegendFilterKey;
  label: string;
  color: ChipColor;
  icon?: React.ReactNode;
}

export interface Props {
  /** controlled value */
  value?: LegendFilterKey;
  /** uncontrolled default value */
  defaultValue?: LegendFilterKey;
  /** callback when filter changes */
  onChange?: (key: LegendFilterKey) => void;
  /** optional: override items */
  items?: LegendFilterItem[];
  /** optional: className for wrapper */
  className?: string;
  /** optional: disable entire control */
  disabled?: boolean;
}

const defaultItems: LegendFilterItem[] = [
  { key: "all", label: "전체", color: "red", icon: <Filter size={8} /> },
  { key: "under60", label: "60% 미만", color: "red", icon: <Filter size={8} /> },
  { key: "between60and80", label: "60% 이상 80% 미만", color: "orange", icon: <Filter size={8} /> },
  { key: "between80and90", label: "80% 이상 90% 미만", color: "green", icon: <Filter size={8} /> },
  { key: "between90and100", label: "90% 이상 100%", color: "skyblue", icon: <Filter size={8} /> },
  { key: "stop", label: "운영중지", color: "black", icon: <MinusCircle size={8} /> },
];

export default function LegendFilter({
  value,
  defaultValue = "all",
  onChange,
  items = defaultItems,
  className,
  disabled = false,
}:Props){
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = React.useState<LegendFilterKey>(defaultValue);
  const active = isControlled ? (value as LegendFilterKey) : innerValue;

  const handleClick = (key: LegendFilterKey) => {
    if (disabled) return;
    if (!isControlled) setInnerValue(key);
    onChange?.(key);
  };

  return (
    <List id="legend_filter_btn_list" className={className} role="list" aria-label="범례 필터">
      {items.map((item) => {
        const isActive = active === item.key;
        return (
          <ListItem key={item.key} role="listitem">
            <Button
              type="button"
              className="legend_filter_btn style-reac style-reac-03"
              data-filter={item.key}
              $active={isActive}
              $disabled={disabled}
              onClick={() => handleClick(item.key)}
              aria-pressed={isActive}
              disabled={disabled}
            >
              <Left>
                <ColorChip className={`color-chip ${item.color}`} $color={item.color} aria-hidden />
                <IconWrap aria-hidden>{item.icon}</IconWrap>
              </Left>
              <Label>{item.label}</Label>
            </Button>
          </ListItem>
        );
      })}
    </List>
  );
};

/* ---------------- styles ---------------- */

const List = styled.ul`
    position: absolute;
    right: 12px;
    top: 12px;
    z-index: 99;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    margin: 0;
    list-style: none;
`;

const ListItem = styled.li`
  margin: 0;
  padding: 0;
`;

const Button = styled.button<{ $active: boolean; $disabled: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: #fff;
  color: #111;
  cursor: pointer;
  user-select: none;
  transition: background 120ms ease, border-color 120ms ease, transform 80ms ease;
  &:hover {
    background: rgba(0, 0, 0, 0.03);
  }
  &:active {
    transform: translateY(1px);
  }
  ${({ $active }) =>
    $active &&
    css`
      border-color: rgba(0, 0, 0, 0.28);
      background: rgba(0, 0, 0, 0.06);
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04) inset;
      font-weight: 600;
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.55;
      cursor: not-allowed;
      &:hover {
        background: #fff;
      }
      &:active {
        transform: none;
      }
    `}
`;

const Left = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const Label = styled.span`
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
`;

const IconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  color: rgba(0, 0, 0, 0.55);
`;

const ColorChip = styled.span<{ $color: ChipColor }>`
  width: 10px;
  height: 10px;
  border-radius: 999px;
  display: inline-block;

  ${({ $color }) => chipColorCss($color)}
`;

function chipColorCss(color: ChipColor) {
  switch (color) {
    case "red":
      return css`
        background: #ef4444;
      `;
    case "orange":
      return css`
        background: #f97316;
      `;
    case "green":
      return css`
        background: #22c55e;
      `;
    case "skyblue":
      return css`
        background: #38bdf8;
      `;
    case "black":
      return css`
        background: #111827;
      `;
    default:
      return css`
        background: #9ca3af;
      `;
  }
}