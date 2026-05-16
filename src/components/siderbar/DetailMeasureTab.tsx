import styled from "styled-components";
import { useKeyStore } from "../../store/FilterStore";
import { useEffect, useState } from "react";
import type { Reservoir } from "../../types/reservoir";
import { mockReservoirs } from "../../datas/mock";
import { formatFloat, formatNumber } from "../../lib/format";
import { getLegendColor } from "../../datas/legend";
//실제 데이터로 변경
export default function MeasureTab(){
const {selectedId} = useKeyStore()
const [item, setItem] = useState<Reservoir | null>(null)
useEffect(() => {
    if(selectedId){
        const selectedItems = mockReservoirs.filter((data) => data.id === selectedId)
        if(selectedItems.length > 0){
            setItem(selectedItems[0])
        }
    }
},[selectedId])
return(
    <Section aria-label="계측값">
        <MeasureGrid>
        <WaterGaugeCard>
            <GaugeTitle>수위</GaugeTitle>
            <GaugeWrap>
            <GaugeMin>
                <span>0.00m</span>
            </GaugeMin>

            <GaugeBar>
                <GaugeFill
                $percent={Math.max(
                    0,
                    Math.min(
                    100,
                    (item?.detail.waterRate / 100) * 100
                    )
                )}
                $color={getLegendColor("between90and100")}
                >
                <GaugePercent>
                    {formatFloat(item?.detail.waterRate, 1)}%
                </GaugePercent>
                </GaugeFill>
            </GaugeBar>

            <GaugeMax>
                <span>{formatFloat(item?.detail.fullWaterLevel, 2)}m</span>
            </GaugeMax>
            </GaugeWrap>

            <GaugeCurrent>
            현재: <b>{formatFloat(item?.detail.waterLevel, 2)}m</b>
            </GaugeCurrent>
        </WaterGaugeCard>

        <DataCard>
            <DataList>
            <DataRow>
                <dt>계측일시</dt>
                <dd>{item?.detail.measuredAt}</dd>
            </DataRow>
            <DataRow>
                <dt>수위(m)</dt>
                <dd>{formatFloat(item?.detail.waterLevel, 2)}</dd>
            </DataRow>
            <DataRow>
                <dt>저수율(%)</dt>
                <dd>{formatFloat(item?.detail.waterRate, 1)}</dd>
            </DataRow>
            <DataRow>
                <dt>저수량(톤)</dt>
                <dd>{formatNumber(item?.detail.waterAmount)}</dd>
            </DataRow>
            <DataRow>
                <dt>배터리(V)</dt>
                <dd>{formatFloat(item?.detail.battery, 1)}</dd>
            </DataRow>
            <DataRow>
                <dt>총저수량(톤)</dt>
                <dd>{formatNumber(item?.detail.totalCapacity)}</dd>
            </DataRow>
            <DataRow>
                <dt>유효저수량(톤)</dt>
                <dd>{formatNumber(item?.detail.effectiveCapacity)}</dd>
            </DataRow>
            <DataRow>
                <dt>만수위(m)</dt>
                <dd>{formatFloat(item?.detail.fullWaterLevel, 2)}</dd>
            </DataRow>
            <DataRow>
                <dt>사수위(m)</dt>
                <dd>{formatFloat(item?.detail.deadWaterLevel, 2)}</dd>
            </DataRow>
            </DataList>
        </DataCard>
        </MeasureGrid>

        <ChartCard>
        <ChartHeader>수위 변화(샘플 영역)</ChartHeader>
        <ChartPlaceholder>
            차트 라이브러리(ApexCharts/Recharts 등) 연동 위치
        </ChartPlaceholder>
        </ChartCard>
    </Section>
)
}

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