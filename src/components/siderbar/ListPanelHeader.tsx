import { useMemo } from "react";
import { formatFloat } from "../../lib/format";
import styled from "styled-components";
import type { Reservoir } from "../../types/reservoir";

interface Props{
  data: Reservoir[]
}
// 실데이터로 변경 필요
export default function Header({data}:Props){
  const summary = useMemo(() => {
    const count = data.length;
    const avgRate =
      data.reduce((acc, r) => acc + r.waterRate, 0) / Math.max(count, 1);
    const totalAmountTon = data.reduce((acc, r) => acc + r.waterAmount, 0);
    return { count, avgRate, totalAmountTon };
  }, []);
    return(
        <Container>
          <Title>순천 저수지 현황</Title>
          <Contents>
            <Box>
              <Label>지점수</Label>
              <Value>{summary.count}</Value>
            </Box>
            <Box>
              <Label>저수율(%)</Label>
              <Value>{formatFloat(summary.avgRate, 1)}</Value>
            </Box>
            <Box>
              <Label>저수량(천톤)</Label>
              <Value>{formatFloat(summary.totalAmountTon / 1000, 1)}</Value>
            </Box>
          </Contents>
        </Container>
    )
}

const Container = styled.div`
  padding: 16px 16px 10px;
  border-bottom: 1px solid #f0f0f0;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;
const Contents = styled.ul`
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`;

const Box = styled.li`
  border: 1px solid #efefef;
  border-radius: 16px;
  padding: 10px 10px;
  background: #fafafa;
`;

const Label = styled.p`
  margin: 0;
  font-size: 12px;
  color: #666;
`;

export const Value = styled.p`
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 800;
  color: #111;
`;
