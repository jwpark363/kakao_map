import { useMemo, useState } from "react";
import styled, { css } from "styled-components";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  BarChart3,
  Table as TableIcon,
  CheckCircle2,
  X,
  Save,
  Download,
  AlignJustify,
  RotateCcw,
} from "lucide-react";
import type { DetailTab, FilterKey, ReservoirStatus, SortKey } from "../types/reservoir";
import SiderbarHeader from "./siderbar/Header";
import { formatFloat, formatNumber, rateToFilterKey } from "../lib/format";
import { mockReservoirs } from "../datas/mock";
import { ColorChip, Header, HeaderTitle, InfoBox, InfoLabel, 
  InfoRow, InfoValue, SubTitle, Select, 
  ChipMeta} from "./siderbar/SiderbarStyled";
import Filter from "./siderbar/Filter";
import PointList from "./siderbar/PointPanel";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  // 상황/상세 패널 전환
  const [view, setView] = useState<"situation" | "detail">("situation");
  // 선택 저수지
  const [selectedId, setSelectedId] = useState<string>(mockReservoirs[0]?.id);
  // 탭
  const [activeTab, setActiveTab] = useState<DetailTab>("measure");
  // 필터칩: 여러 개 선택 가능
  const [filterSet, setFilterSet] = useState<Set<FilterKey>>(
    () => new Set<FilterKey>(["all", "under60", "between60and80", "between80and90", "between90and100", "stop"])
  );
  // 범례 버튼(동일 필터 상태를 공유하도록)
  const [sortKey, setSortKey] = useState<SortKey>("all");
  const selected = useMemo(
    () => mockReservoirs.find((r) => r.id === selectedId) ?? mockReservoirs[0],
    [selectedId]
  );
  const filteredSorted = useMemo(() => {
    const isAll = filterSet.has("all");
    const list = mockReservoirs.filter((r) => {
      if (isAll) return true;
      const key = rateToFilterKey(r.waterRate, r.status);
      return filterSet.has(key);
    });

    if (sortKey === "high") return [...list].sort((a, b) => b.waterRate - a.waterRate);
    if (sortKey === "low") return [...list].sort((a, b) => a.waterRate - b.waterRate);
    return list;
  }, [filterSet, sortKey]);

  const handleChipToggle = (key: FilterKey) => {
    setFilterSet((prev) => {
      const next = new Set(prev);

      if (key === "all") {
        // all 토글: all ON이면 나머지 의미상 무관하지만 UI 편의상 유지
        if (next.has("all")) next.delete("all");
        else next.add("all");
        return next;
      }

      // 개별 필터 토글 시 all은 해제
      next.delete("all");
      if (next.has(key)) next.delete(key);
      else next.add(key);

      // 아무것도 없으면 all로 복귀
      if (next.size === 0) next.add("all");
      return next;
    });
  };

  const openDetail = (id: string) => {
    setSelectedId(id);
    setView("detail");
    setActiveTab("measure");
  };

  const closeDetail = () => setView("situation");

  return (
    <Aside $collapsed={collapsed} aria-label="저수지 사이드 메뉴">
        {/* 토글 버튼 */}
      <SideToggle
        type="button"
        onClick={() => setCollapsed((v) => !v)}
        aria-label="사이드바 토글"
        title="사이드바 토글"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </SideToggle>

      {/* 상황 패널 */}
      <Panel $active={view === "situation"}>
        <SiderbarHeader />
        <Content>
          {/* 필터 영역 */}
          <Filter filterSet={filterSet} sortKey={sortKey} setSortKey={setSortKey} handleChipToggle={handleChipToggle} />
          {/* Point List 테이블 */}
          <PointList reservoirList={filteredSorted} openDetail={openDetail}/>
        </Content>
      </Panel>

      {/* 상세 패널 */}
      <Panel $active={view === "detail"}>
        {selected && (
          <>
            <Header>
              <DetailHeaderRow>
                <ColorChip
                  $color={
                    selected.status === "stop"
                      ? ChipMeta.stop.color
                      : ChipMeta[rateToFilterKey(selected.waterRate, selected.status) as Exclude<FilterKey, "all">].color
                  }
                  $size="big"
                />
                <div>
                  <HeaderTitle>{selected.name} 저수지</HeaderTitle>
                  <SubTitle>{selected.detail.storeIdLabel}</SubTitle>
                </div>

                <IconButton
                  type="button"
                  onClick={closeDetail}
                  aria-label="저수지 현황으로 돌아가기"
                  title="닫기"
                >
                  <X size={18} />
                </IconButton>
              </DetailHeaderRow>

              <InfoRow>
                <InfoBox>
                  <InfoLabel>계측상태</InfoLabel>
                  <StatusValue $status={selected.status}>
                    {selected.detail.statusLabel}
                  </StatusValue>
                </InfoBox>
                <InfoBox>
                  <InfoLabel>표준코드</InfoLabel>
                  <InfoValue>{selected.detail.standardCode}</InfoValue>
                </InfoBox>
                <InfoBox>
                  <InfoLabel>설치일자</InfoLabel>
                  <InfoValue>{selected.detail.installationDate}</InfoValue>
                </InfoBox>
              </InfoRow>
            </Header>

            <Content>
              {/* 탭 */}
              <TabList role="tablist" aria-label="상세 탭">
                <TabButton
                  role="tab"
                  aria-selected={activeTab === "measure"}
                  $active={activeTab === "measure"}
                  onClick={() => setActiveTab("measure")}
                >
                  계측값
                </TabButton>
                <TabButton
                  role="tab"
                  aria-selected={activeTab === "history"}
                  $active={activeTab === "history"}
                  onClick={() => setActiveTab("history")}
                >
                  기록보기
                </TabButton>
                <TabButton
                  role="tab"
                  aria-selected={activeTab === "capacity"}
                  $active={activeTab === "capacity"}
                  onClick={() => setActiveTab("capacity")}
                >
                  내용적차트
                </TabButton>
                <TabButton
                  role="tab"
                  aria-selected={activeTab === "video"}
                  $active={activeTab === "video"}
                  onClick={() => setActiveTab("video")}
                >
                  영상정보
                </TabButton>
                <TabButton
                  role="tab"
                  aria-selected={activeTab === "spec"}
                  $active={activeTab === "spec"}
                  onClick={() => setActiveTab("spec")}
                >
                  제원정보
                </TabButton>
              </TabList>

              {/* 탭 내용 */}
              {activeTab === "measure" && (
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
                                (selected.detail.waterRate / 100) * 100
                              )
                            )}
                            $color={ChipMeta.between90and100.color}
                          >
                            <GaugePercent>
                              {formatFloat(selected.detail.waterRate, 1)}%
                            </GaugePercent>
                          </GaugeFill>
                        </GaugeBar>

                        <GaugeMax>
                          <span>{formatFloat(selected.detail.fullWaterLevel, 2)}m</span>
                        </GaugeMax>
                      </GaugeWrap>

                      <GaugeCurrent>
                        현재: <b>{formatFloat(selected.detail.waterLevel, 2)}m</b>
                      </GaugeCurrent>
                    </WaterGaugeCard>

                    <DataCard>
                      <DataList>
                        <DataRow>
                          <dt>계측일시</dt>
                          <dd>{selected.detail.measuredAt}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>수위(m)</dt>
                          <dd>{formatFloat(selected.detail.waterLevel, 2)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>저수율(%)</dt>
                          <dd>{formatFloat(selected.detail.waterRate, 1)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>저수량(톤)</dt>
                          <dd>{formatNumber(selected.detail.waterAmount)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>배터리(V)</dt>
                          <dd>{formatFloat(selected.detail.battery, 1)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>총저수량(톤)</dt>
                          <dd>{formatNumber(selected.detail.totalCapacity)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>유효저수량(톤)</dt>
                          <dd>{formatNumber(selected.detail.effectiveCapacity)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>만수위(m)</dt>
                          <dd>{formatFloat(selected.detail.fullWaterLevel, 2)}</dd>
                        </DataRow>
                        <DataRow>
                          <dt>사수위(m)</dt>
                          <dd>{formatFloat(selected.detail.deadWaterLevel, 2)}</dd>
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
              )}

              {activeTab === "history" && (
                <Section aria-label="기록보기">
                  <HistoryControls>
                    <ControlGroup>
                      <Label>조회기간</Label>
                      <Row>
                        <Input type="date" aria-label="시작일" />
                        <span>~</span>
                        <Input type="date" aria-label="종료일" />
                      </Row>
                    </ControlGroup>

                    <ControlGroup>
                      <Label>자료구분</Label>
                      <Select aria-label="자료구분">
                        <option value="collected">수집데이터</option>
                        <option value="hourly">시간데이터</option>
                        <option value="daily">일간데이터</option>
                      </Select>
                    </ControlGroup>

                    <ActionGroup>
                      <SquareButton title="검색" aria-label="검색">
                        <Search size={18} />
                      </SquareButton>

                      <SquareButton title="그래프 보기" aria-label="그래프 보기" $active>
                        <BarChart3 size={18} />
                      </SquareButton>

                      <SquareButton title="표 보기" aria-label="표 보기">
                        <TableIcon size={18} />
                      </SquareButton>
                    </ActionGroup>
                  </HistoryControls>

                  <Split>
                    <ChartCard>
                      <ChartHeader>기록 그래프(샘플)</ChartHeader>
                      <ChartPlaceholder>메인 차트 영역</ChartPlaceholder>
                    </ChartCard>
                    <ChartCard>
                      <ChartHeader>전압 그래프(샘플)</ChartHeader>
                      <ChartPlaceholder>전압 차트 영역</ChartPlaceholder>
                    </ChartCard>
                  </Split>

                  <ChartCard>
                    <ChartHeader>Brush(샘플)</ChartHeader>
                    <ChartPlaceholder>브러시 차트 영역</ChartPlaceholder>
                  </ChartCard>

                  <TableCard>
                    <Table>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>계측일시</th>
                          <th>수위(m)</th>
                          <th>저수율(%)</th>
                          <th>배터리(V)</th>
                          <th>솔라(V)</th>
                          <th>강수량(mm)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selected.detail.history.length === 0 ? (
                          <tr>
                            <td colSpan={7}>
                              <Empty>표시할 기록 데이터가 없습니다.</Empty>
                            </td>
                          </tr>
                        ) : (
                          selected.detail.history.map((h) => (
                            <tr key={h.no}>
                              <td>{h.no}</td>
                              <td>{h.measuredAt}</td>
                              <td>{formatFloat(h.waterLevel, 2)}</td>
                              <td>{formatFloat(h.waterRate, 1)}</td>
                              <td>{formatFloat(h.battery, 1)}</td>
                              <td>{formatFloat(h.solar, 1)}</td>
                              <td>{formatFloat(h.rainfall, 1)}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </Table>
                  </TableCard>
                </Section>
              )}

              {activeTab === "capacity" && (
                <Section aria-label="내용적차트">
                  <CapacityControls>
                    <ControlGroup>
                      <Label>사수위(m)</Label>
                      <Input type="number" step="0.01" placeholder="0.00" />
                    </ControlGroup>
                    <ControlGroup>
                      <Label>만수위(m)</Label>
                      <Input type="number" step="0.01" placeholder="6.00" />
                    </ControlGroup>
                    <ControlGroup>
                      <Label>수위간격</Label>
                      <Select>
                        <option value="0.5">0.5m</option>
                        <option value="1">1m</option>
                        <option value="1.5">1.5m</option>
                        <option value="2">2m</option>
                      </Select>
                    </ControlGroup>

                    <ActionGroup>
                      <SquareButton title="설정값 적용" aria-label="설정값 적용">
                        <CheckCircle2 size={18} />
                      </SquareButton>
                      <SquareButton title="데이터 정렬" aria-label="데이터 정렬">
                        <AlignJustify size={18} />
                      </SquareButton>
                      <SquareButton title="설정값 초기화" aria-label="설정값 초기화">
                        <RotateCcw size={18} />
                      </SquareButton>
                      <SquareButton title="설정값 저장" aria-label="설정값 저장">
                        <Save size={18} />
                      </SquareButton>
                      <SquareButton title="차트 다운로드" aria-label="차트 다운로드">
                        <Download size={18} />
                      </SquareButton>
                    </ActionGroup>
                  </CapacityControls>

                  <ChartCard>
                    <ChartHeader>내용적 차트(샘플)</ChartHeader>
                    <ChartPlaceholder>차트 영역</ChartPlaceholder>
                  </ChartCard>
                </Section>
              )}

              {activeTab === "video" && (
                <Section aria-label="영상정보">
                  <HistoryControls>
                    <ControlGroup>
                      <Label>조회기간</Label>
                      <Row>
                        <Input type="date" aria-label="시작일" />
                        <span>~</span>
                        <Input type="date" aria-label="종료일" />
                      </Row>
                    </ControlGroup>

                    <ActionGroup>
                      <SquareButton title="검색" aria-label="검색">
                        <Search size={18} />
                      </SquareButton>
                      <Segmented>
                        <SegButton $active>작게</SegButton>
                        <SegButton>크게</SegButton>
                      </Segmented>
                    </ActionGroup>
                  </HistoryControls>

                  <VideoGrid>
                    {selected.detail.videos.length === 0 ? (
                      <Empty>표시할 영상/이미지가 없습니다.</Empty>
                    ) : (
                      selected.detail.videos.map((v, idx) => (
                        <VideoCard key={`${v.date}-${idx}`}>
                          <MediaWrap>
                            {v.type === "youtube" ? (
                              <iframe
                                width="560"
                                height="315"
                                src={v.src}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                              />
                            ) : (
                              <img src={v.src} alt="영상 썸네일" />
                            )}
                          </MediaWrap>
                          <MediaCaption>{v.date}</MediaCaption>
                        </VideoCard>
                      ))
                    )}
                  </VideoGrid>
                </Section>
              )}

              {activeTab === "spec" && (
                <Section aria-label="제원정보">
                  <SpecList>
                    <SpecItem>
                      <dt>지점수</dt>
                      <dd>{selected.detail.spec.pointElevation || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>만수위</dt>
                      <dd>{selected.detail.spec.fullWaterLevel || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>사수위</dt>
                      <dd>{selected.detail.spec.deadWaterLevel || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>총저수량</dt>
                      <dd>{selected.detail.spec.totalCapacity || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>유효저수량</dt>
                      <dd>{selected.detail.spec.effectiveCapacity || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>유역면적</dt>
                      <dd>{selected.detail.spec.basinArea || "-"}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>소재지</dt>
                      <dd>{selected.detail.spec.address}</dd>
                    </SpecItem>
                    <SpecItem>
                      <dt>관할지사</dt>
                      <dd>{selected.detail.spec.office}</dd>
                    </SpecItem>
                  </SpecList>

                  <TableCard>
                    <Table>
                      <tbody>
                        <tr>
                          <td>{selected.detail.spec.table.기준일자}</td>
                          <th scope="row">기준일시</th>
                          <td>{selected.detail.spec.table.기준일시}</td>
                        </tr>
                        <tr>
                          <td>{selected.detail.spec.table.저수량_좌}</td>
                          <th scope="row">저수량</th>
                          <td>{selected.detail.spec.table.저수량_우}</td>
                        </tr>
                        <tr>
                          <td>{selected.detail.spec.table.저수위_좌}</td>
                          <th scope="row">저수위</th>
                          <td>{selected.detail.spec.table.저수위_우}</td>
                        </tr>
                        <tr>
                          <td>{selected.detail.spec.table.방류량_좌}</td>
                          <th scope="row">방류량</th>
                          <td>{selected.detail.spec.table.방류량_우}</td>
                        </tr>
                      </tbody>
                    </Table>
                  </TableCard>
                </Section>
              )}
            </Content>
          </>
        )}
      </Panel>
    </Aside>
  );
}

/** -----------------------------
 * Styled Components
 * ------------------------------ */

const Aside = styled.aside<{ $collapsed: boolean }>`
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

const Panel = styled.div<{ $active: boolean }>`
  display: ${({ $active }) => ($active ? "flex" : "none")};
  flex-direction: column;
  height: calc(100% - 80px); /* legend 높이만큼 */
  margin-top: 8px;
  overflow: hidden;
`;

const StatusValue = styled.p<{ $status: ReservoirStatus }>`
  margin: 6px 0 0;
  font-size: 18px;
  font-weight: 800;
  ${({ $status }) =>
    $status === "stop"
      ? css`
          color: #ff3b30;
        `
      : css`
          color: #111;
        `}
`;

const Content = styled.div`
  padding: 12px 16px 16px;
  overflow: auto;
`;

const SideToggle = styled.button`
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

const DetailHeaderRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

const IconButton = styled.button`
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

const TabList = styled.ul`
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const TabButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  border-radius: 14px;
  padding: 10px 12px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
`;

const Section = styled.section`
  display: grid;
  gap: 12px;
`;

const MeasureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const WaterGaugeCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

const GaugeTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 900;
`;

const GaugeWrap = styled.div`
  display: grid;
  grid-template-columns: 52px 1fr 52px;
  gap: 10px;
  align-items: center;
`;

const GaugeMin = styled.div`
  font-size: 12px;
  color: #666;
`;

const GaugeMax = styled.div`
  font-size: 12px;
  color: #666;
  text-align: right;
`;

const GaugeBar = styled.div`
  height: 170px;
  border-radius: 18px;
  background: linear-gradient(180deg, #f6f7f9 0%, #ffffff 100%);
  border: 1px solid #efefef;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
`;

const GaugeFill = styled.div<{ $percent: number; $color: string }>`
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

const GaugePercent = styled.span`
  font-size: 12px;
  font-weight: 900;
  color: #fff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

const GaugeCurrent = styled.p`
  margin: 10px 0 0;
  font-size: 13px;
  color: #111;

  b {
    font-weight: 900;
  }
`;

const DataCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

const DataList = styled.dl`
  margin: 0;
  display: grid;
  gap: 10px;
`;

const DataRow = styled.div`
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

const ChartCard = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
`;

const ChartHeader = styled.div`
  font-size: 14px;
  font-weight: 900;
  margin-bottom: 10px;
`;

const ChartPlaceholder = styled.div`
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

const HistoryControls = styled.div`
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 12px;
  background: #fff;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
`;

const ControlGroup = styled.div`
  display: grid;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 12px;
  color: #666;
  font-weight: 800;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    color: #666;
    font-weight: 800;
  }
`;

const Input = styled.input`
  border: 1px solid #e6e6e6;
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 13px;
  outline: none;
  background: #fff;
  min-width: 140px;
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const SquareButton = styled.button<{ $active?: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  cursor: pointer;
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

const Empty = styled.div`
  padding: 18px 10px;
  text-align: center;
  color: #777;
  font-weight: 800;
`;

const CapacityControls = styled(HistoryControls)`
  justify-content: flex-start;
`;

const Segmented = styled.div`
  border: 1px solid #e6e6e6;
  background: #fff;
  border-radius: 16px;
  padding: 4px;
  display: flex;
  gap: 4px;
`;

const SegButton = styled.button<{ $active?: boolean }>`
  border: none;
  cursor: pointer;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 900;
  font-size: 13px;
  background: ${({ $active }) => ($active ? "#111" : "transparent")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
`;

const VideoGrid = styled.div`
  display: grid;
  gap: 12px;
`;

const VideoCard = styled.figure`
  margin: 0;
  border: 1px solid #efefef;
  border-radius: 18px;
  overflow: hidden;
  background: #fff;
`;

const MediaWrap = styled.div`
  width: 100%;
  aspect-ratio: 16/9;
  background: #000;

  iframe,
  img {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    object-fit: cover;
  }
`;

const MediaCaption = styled.figcaption`
  padding: 10px 12px;
  font-size: 12px;
  color: #666;
  font-weight: 800;
`;

const SpecList = styled.dl`
  margin: 0;
  border: 1px solid #efefef;
  border-radius: 18px;
  padding: 14px;
  background: #fff;
  display: grid;
  gap: 10px;
`;

const SpecItem = styled.div`
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 10px;
  align-items: baseline;

  dt {
    color: #666;
    font-size: 12px;
    font-weight: 900;
  }

  dd {
    margin: 0;
    font-size: 13px;
    font-weight: 800;
    color: #111;
  }
`;

const LegendBox = styled.div<{ $collapsed: boolean }>`
  height: 68px;
  border-top: 1px solid #f0f0f0;
  background: #fff;
  padding: 10px 12px;
  overflow-x: auto;
  display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};
`;

const LegendList = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const LegendButton = styled.button<{ $active: boolean }>`
  border: 1px solid ${({ $active }) => ($active ? "#111" : "#e6e6e6")};
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#111")};
  border-radius: 999px;
  padding: 10px 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
`;