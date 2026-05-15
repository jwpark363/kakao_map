import styled, { css } from "styled-components";
import {MapPin, BarChart3, Settings, User, Moon, Sun} from "lucide-react";
import { useThemeStore } from "../store/ThemeStore";
import HeaderLeft from "./header/Left";

type TopTab = "reservoir" | "canal";
type RightAction = "map" | "graph" | "setting" | "user";

interface HeaderProps {
  activeTab?: TopTab;
  onChangeTab?: (tab: TopTab) => void;
  activeAction?: RightAction;
  onChangeAction?: (action: RightAction) => void;
  onLogout?: () => void;
  logoSrc?: string;
  logoHref?: string;
}

export default function Header({
  activeTab = "reservoir",
  onChangeTab,
  activeAction = "map",
  onChangeAction,
  onLogout,
}:HeaderProps){

    const { isDark, toggleTheme } = useThemeStore();

  const handleLogout = () => {
    if (onLogout) return onLogout();
    alert("로그아웃 하시겠습니까?");
  };

  return (
    <Container id="header">
      <Wrap id="header_wrap">
        {/* LEFT */}
        <HeaderLeft />
        {/* CENTER */}
        <Center id="header_center">
          <CenterList>
            <CenterItem $active={activeTab === "reservoir"} className="active">
              <CenterA
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeTab?.("reservoir");
                }}
              >
                저수지
              </CenterA>
            </CenterItem>

            <CenterItem $active={activeTab === "canal"}>
              <CenterA
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  if (!onChangeTab) alert("준비중입니다.");
                  onChangeTab?.("canal");
                }}
              >
                수로
              </CenterA>
            </CenterItem>
          </CenterList>
        </Center>

        {/* RIGHT */}
        <Right id="header_right">
          <RightList>
            <ActionItem $active={activeAction === "map"} className="action_map active">
              <IconButtonLike
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeAction?.("map");
                }}
                aria-label="지도"
                title="지도"
              >
                <MapPin size={20} strokeWidth={1.8} />
              </IconButtonLike>
            </ActionItem>

            <ActionItem $active={activeAction === "graph"} className="action_graph">
              <IconButtonLike
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeAction?.("graph");
                }}
                aria-label="그래프"
                title="그래프"
              >
                <BarChart3 size={20} strokeWidth={1.8} />
              </IconButtonLike>
            </ActionItem>

            <ActionItem $active={activeAction === "setting"} className="action_setting">
              <IconButtonLike
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  onChangeAction?.("setting");
                }}
                aria-label="설정"
                title="설정"
              >
                <Settings size={20} strokeWidth={1.8} />
              </IconButtonLike>
            </ActionItem>

            <ActionItem $active={activeAction === "user"} className="action_user">
              <IconButtonLike
                href="#none"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
                aria-label="사용자/로그아웃"
                title="로그아웃"
              >
                <User size={20} strokeWidth={1.8} />
              </IconButtonLike>
            </ActionItem>

            <ThemeToggleLi className="theme_toggle_li">
              <ThemeToggleButton
                id="theme_toggle"
                className="toggle_btn"
                aria-label={isDark ? "라이트모드로 전환" : "다크모드로 전환"}
                aria-pressed={isDark}
                title={isDark ? "라이트모드로 전환" : "다크모드로 전환"}
                type="button"
                onClick={toggleTheme}
              >
                <ToggleIconSpan className="toggle_icon moon" $visible={!isDark}>
                  <Moon size={20} strokeWidth={1.8} />
                </ToggleIconSpan>

                <ToggleThumb className="toggle_thumb" $pressed={isDark} />

                <ToggleIconSpan className="toggle_icon sun" $visible={isDark}>
                  <Sun size={18} strokeWidth={1.8} />
                </ToggleIconSpan>
              </ThemeToggleButton>
            </ThemeToggleLi>
          </RightList>
        </Right>
      </Wrap>
    </Container>
  );
};

const Container = styled.header`
  width: 100%;
  background: ${({ theme }) => theme.bgColor ?? "#fff"};
  color: ${({ theme }) => theme.textColor ?? "#1e1e1e"};
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
`;

const Wrap = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 10px 24px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const Center = styled.div`
  justify-self: center;

  @media (max-width: 980px) {
    justify-self: start;
  }
`;

const CenterList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

const CenterItem = styled.li<{ $active?: boolean }>`
  border-radius: 999px;

  ${({ $active }) =>
    $active
      ? css`
          background: rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.12);
        `
      : css`
          background: transparent;
          border: 1px solid transparent;
        `}
`;

const CenterA = styled.a`
  display: inline-flex;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 700;
  color: inherit;
`;

const Right = styled.div`
  justify-self: end;

  @media (max-width: 980px) {
    justify-self: start;
  }
`;

const RightList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

const ActionItem = styled.li<{ $active?: boolean }>`
  border-radius: 12px;
  border: 1px solid transparent;

  ${({ $active }) =>
    $active &&
    css`
      border-color: rgba(0, 0, 0, 0.14);
      background: rgba(0, 0, 0, 0.04);
    `}
`;

const IconButtonLike = styled.a`
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  color: inherit;

  &:hover {
    background: rgba(0, 0,  0, 0.05);
  }

  svg {
    display: block;
  }
`;

const ThemeToggleLi = styled.li``;

const ThemeToggleButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;

  height: 40px;
  padding: 6px 10px;
  border-radius: 999px;

  border: 1px solid rgba(0, 0, 0, 0.14);
  background: rgba(0, 0, 0, 0.04);
  color: inherit;

  cursor: pointer;
`;

const ToggleIconSpan = styled.span<{ $visible: boolean }>`
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: ${({ $visible }) => ($visible ? 1 : 0.35)};
  transition: opacity 0.15s ease;
`;

const ToggleThumb = styled.span<{ $pressed: boolean }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: ${({ $pressed }) => ($pressed ? "calc(100% - 30px)" : "10px")};

  width: 20px;
  height: 20px;
  border-radius: 999px;
  background: ${({ theme }) => theme.accentColor ?? "#0984e3"};
  transition: left 0.18s ease;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
  pointer-events: none;
`;