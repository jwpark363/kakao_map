import { useEffect, useRef } from "react";
import styled from "styled-components";

const Container = styled.div`
    width: 100%;
    height: 100%;
    background-color: ${props => props.theme.bgColor};
`
export default function KakaoMap(){
  // 1. Ref 타입 지정 (HTMLDivElement)
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 2. window 객체에서 kakao 추출
    const { kakao } = window;

    if (mapRef.current && kakao) {
      const options = {
        center: new kakao.maps.LatLng(37.5665, 126.9780),
        level: 10,
      };

      // 3. 지도 인스턴스 생성
      const map = new kakao.maps.Map(mapRef.current, options);

      // 4. 마커 생성 및 표시
      const markerPosition = new kakao.maps.LatLng(37.5665, 126.9780);
      const marker = new kakao.maps.Marker({
        position: markerPosition,
      });
      marker.setMap(map);
    }
  }, []);

  return <Container id="map" ref={mapRef} />;
};