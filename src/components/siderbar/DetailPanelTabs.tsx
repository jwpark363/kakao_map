import styled from "styled-components";
import { useKeyStore } from "../../store/FilterStore";

export default function DetailTabList(){
    const {tabKey, setTabKey} = useKeyStore()
return(
    <TabList role="tablist" aria-label="상세 탭">
        <TabButton
            role="tab"
            aria-selected={tabKey === "measure"}
            $active={tabKey === "measure"}
            onClick={() => setTabKey("measure")}
        >
            계측값
        </TabButton>
        <TabButton
            role="tab"
            aria-selected={tabKey === "history"}
            $active={tabKey === "history"}
            onClick={() => setTabKey("history")}
        >
            기록보기
        </TabButton>
        <TabButton
            role="tab"
            aria-selected={tabKey === "capacity"}
            $active={tabKey === "capacity"}
            onClick={() => setTabKey("capacity")}
        >
            내용적차트
        </TabButton>
        <TabButton
            role="tab"
            aria-selected={tabKey === "video"}
            $active={tabKey === "video"}
            onClick={() => setTabKey("video")}
        >
            영상정보
        </TabButton>
        <TabButton
            role="tab"
            aria-selected={tabKey === "spec"}
            $active={tabKey === "spec"}
            onClick={() => setTabKey("spec")}
        >
            제원정보
        </TabButton>
    </TabList>
)
}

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
