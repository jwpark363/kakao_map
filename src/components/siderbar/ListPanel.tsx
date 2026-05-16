import styled from "styled-components";
import Header from "./ListPanelHeader";
import { mockReservoirs } from "../../datas/mock";
import Filter from "./Filter";
import PointList from "./PointPanel";

export default function StatusListPanel(){
    return(
    <Container>
        <Header data={mockReservoirs} />
        <Contents>
            {/* 필터 영역 */}
            <Filter />
            {/* Point List 테이블 */}
            <PointList reservoirList={mockReservoirs} />
        </Contents>
    </Container>    
    )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100% - 80px); /* legend 높이만큼 */
  margin-top: 8px;
  overflow: hidden;
`;
export const Contents = styled.div`
  padding: 12px 16px 16px;
  overflow: auto;
`;