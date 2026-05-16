import { LegendList } from "../../datas/legend"
import { useKeyStore, type SortKey } from "../../store/FilterStore";
import styled from "styled-components";

export default function Filter(){
const {filterKeys, sortKey, setFilterKeys, setSortKey} = useKeyStore()
return(
<Container>
    <CircleList aria-label="상태 필터">
    { LegendList.map((item) => (
        <Item key={item.key}>
            <Label title={`필터 ${item.label}`}>
            <Input
                type="checkbox"
                checked={filterKeys.includes(item.key)}
                aria-label={item.label}
                onChange={() => setFilterKeys(item.key)}
            />
            <ColorChip $color={item.color} />
            </Label>
        </Item>
    ))}
    </CircleList>
    <FilterRow>
        <Select
        id="status_filter"
        value={sortKey}
        onChange={(e) => setSortKey(e.target.value as SortKey)}
        aria-label="정렬"
        >
        <option value="all">전체</option>
        <option value="high">높은순</option>
        <option value="low">낮은순</option>
        </Select>
    </FilterRow>
</Container>
)
}

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const CircleList = styled.ul`
  margin: 0 12px;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 12px;
  /* flex-wrap: wrap; */
`;

const Item = styled.li``;

const Label = styled.label`
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  user-select: none;
`;

const Input = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

const ColorChip = styled.span<{ $color: string;}>`
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  display: inline-block;
`;

const FilterRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const Select = styled.select`
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 4px 12px;
  font-size: 14px;
  outline: none;
  color: ${props => props.theme.textColor};
  background: ${props => props.theme.bgColor};
`;