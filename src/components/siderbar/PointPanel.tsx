import { getLegendColor } from "../../datas/legend";
import { formatFloat, formatNumber, rateToFilterKey } from "../../lib/format";
import { useKeyStore } from "../../store/FilterStore";
import type { Reservoir } from "../../types/reservoir";
import { ColorChip, NameButton, Table, TableCard } from "./SiderbarStyled";

interface Props{
    reservoirList: Reservoir[]
}
//button 선택시 state 처리 필요
export default function PointList({reservoirList}:Props){
const {selectedId, setSelectedId} = useKeyStore()
console.log(selectedId)
return(
<TableCard>
    <Table>
        <thead>
        <tr>
            <th>지점명</th>
            <th>수위(m)</th>
            <th>저수율(%)</th>
            <th>저수량(톤)</th>
            <th>계측일시</th>
        </tr>
        </thead>
        <tbody>
        {reservoirList.map((r) => {
            const key = rateToFilterKey(r.waterRate, r.status);
            const color = getLegendColor(key);
            return (
            <tr key={r.id}>
                <td>
                <NameButton onClick={() => setSelectedId(r.id)} type="button">
                    <ColorChip $color={color ?? "#999"} />
                    {r.name}
                </NameButton>
                </td>
                <td>{formatFloat(r.waterLevel, 2)}</td>
                <td>{formatFloat(r.waterRate, 1)}</td>
                <td>{formatNumber(r.waterAmount)}</td>
                <td>{r.measuredAt}</td>
            </tr>
            );
        })}
        </tbody>
    </Table>
</TableCard>
)
}