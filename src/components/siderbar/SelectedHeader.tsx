import { ColorChip, Header, HeaderTitle, InfoBox, InfoLabel, InfoRow, InfoValue } from "./SiderbarStyled";

export default function SelectedHeader(){
    return(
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
    )
}