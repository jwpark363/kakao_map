import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import StatusListPanel from "./siderbar/ListPanel";
import styled from "styled-components";
import DetailStatusPanel from "./siderbar/DetailPanel";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Container $collapsed={collapsed} aria-label="저수지 사이드 메뉴">
        {/* 토글 버튼 */}
      <Toggle
        type="button"
        onClick={() => setCollapsed((v) => !v)}
        aria-label="사이드바 토글"
        title="사이드바 토글"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </Toggle>
      {/* 상황 패널 */}
      {/* <StatusListPanel /> */}
      {/* 상세 패널 */}
      <DetailStatusPanel />
    </Container>
  );
}

/** -----------------------------
 * Styled Components
 * ------------------------------ */

const Container = styled.aside<{ $collapsed: boolean }>`
  position: absolute;
  z-index: 99;
  height: 100%;
  left: ${({ $collapsed }) => ($collapsed ? "-500px" : "0px")};
  width: 420px;
  transition: left 0.2s ease;
  border-left: 1px solid #ececec;
  background: #fff;
  box-shadow: -8px 0 24px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
`;

const Toggle = styled.button`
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