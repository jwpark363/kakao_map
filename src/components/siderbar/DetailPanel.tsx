import styled from "styled-components";
import Header from "./DetailPanelHeader";
import DetailTabList from "./DetailPanelTabs";
import MeasureTab from "./DetailMeasureTab";

export default function DetailStatusPanel(){
return(
    <Container>
        <Header />
        <Content>
          <DetailTabList />
          <MeasureTab />
        </Content>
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
const Content = styled.div`
  padding: 8px;
  overflow: auto;
`;