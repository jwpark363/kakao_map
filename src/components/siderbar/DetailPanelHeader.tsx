import { useEffect, useState } from "react";
import styled from "styled-components";
import type { Reservoir, ReservoirStatus } from "../../types/reservoir";
import { useKeyStore } from "../../store/FilterStore";
import { mockReservoirs } from "../../datas/mock";
import { rateToFilterKey } from "../../lib/format";
import { getLegendColor } from "../../datas/legend";
import { X } from "lucide-react";

export default function Header(){
const {selectedId, setSelectedId} = useKeyStore()
const [item, setItem] = useState<Reservoir | null>(null)
//실제 데이터로 변경
useEffect(() => {
    if(selectedId){
        const selectedItems = mockReservoirs.filter((data) => data.id === selectedId)
        if(selectedItems.length > 0){
            setItem(selectedItems[0])
        }
    }
},[selectedId])
return(
    <Container>
        <TitleRow>
            <StatusColor
                $color={
                item?.status === "stop"
                    ? getLegendColor("stop")
                    : getLegendColor(rateToFilterKey(item?.waterRate, item?.status))
                }
            />
            <div>
                <HeaderTitle>{item?.name} 저수지</HeaderTitle>
                <SubTitle>{item?.detail.storeIdLabel}</SubTitle>
            </div>
            <Button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="저수지 현황으로 돌아가기"
                title="닫기"
            >
                <X size={18} />
            </Button>
        </TitleRow>
        <InfoRow>
            <InfoBox>
                <InfoLabel>계측상태</InfoLabel>
                <InfoStatus $status={item?.status}>
                {item?.detail.statusLabel}
                </InfoStatus>
            </InfoBox>
            <InfoBox>
                <InfoLabel>표준코드</InfoLabel>
                <InfoValue>{item?.detail.standardCode}</InfoValue>
            </InfoBox>
            <InfoBox>
                <InfoLabel>설치일자</InfoLabel>
                <InfoValue>{item?.detail.installationDate}</InfoValue>
            </InfoBox>
        </InfoRow>
    </Container>

)
}
export const Container = styled.div`
  padding: 16px 16px 10px;
  border-bottom: 1px solid #f0f0f0;
`;
export const TitleRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
`;
export const StatusColor = styled.span<{ $color: string }>`
  width: 18px;
  height: 18px;
  border-radius: 999px;
  margin-top: 8px;
  background: ${({ $color }) => $color};
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  display: inline-block;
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
export const Button = styled.button`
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
export const InfoStatus = styled.p<{ $status: ReservoirStatus }>`
  margin: 6px 0 0;
  font-size: 18px;
  font-weight: 800;
  color: ${props => props.$status === "stop" ? "#ff3b30" : "#111"}
`;