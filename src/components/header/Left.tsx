import styled from "styled-components";
import {ExternalLink as ExternalLinkIcon } from "lucide-react";

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 980px) {
    justify-content: space-between;
    flex-wrap: wrap;
  }
`;

const Logo = styled.h1`
  margin: 0;
  display: flex;
  align-items: center;
`;

const LogoLink = styled.a`
  display: inline-flex;
  align-items: center;
`;

const LogoImg = styled.img`
  height: 28px;
  width: auto;
  display: block;
`;

const SystemTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.2px;
  white-space: nowrap;

  @media (max-width: 980px) {
    flex: 1 1 auto;
    white-space: normal;
  }
`;

const ALinkBtn = styled.div`
  margin-left: 10px;

  @media (max-width: 980px) {
    margin-left: 0;
  }
`;
const ExternalLinkA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.02);
  font-size: 13px;
  font-weight: 600;
  color: inherit;
  transition: transform 0.12s ease, background 0.12s ease;

  &:hover {
    transform: translateY(-1px);
    background: rgba(0, 0, 0, 0.04);
  }

  svg {
    display: block;
  }
`;
const IconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const logoSrc = "../assets/logo_color-Co4ZKFU9.svg"
const logoHref = "../main/"

export default function HeaderLeft(){
    return(
        <Left id="header_left">
          <Logo id="logo">
            <LogoLink href={logoHref} title="홈 이동">
              <LogoImg src={logoSrc} alt="" />
            </LogoLink>
          </Logo>

          <SystemTitle>저수지 수위 모니터링 시스템</SystemTitle>

          <ALinkBtn id="a_link_btn">
            <ExternalLinkA
              href="https://rawris-am.ekr.or.kr/wrms/"
              target="_blank"
              rel="noreferrer"
            >
              전국 저수율 현황
              <IconWrap className="icon" aria-hidden="true">
                <ExternalLinkIcon size={14} color="#878787" strokeWidth={2} />
              </IconWrap>
            </ExternalLinkA>
          </ALinkBtn>
        </Left>

    )
}