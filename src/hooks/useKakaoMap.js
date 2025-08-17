// useKakaoMap.js
import { useEffect } from "react";

export default function useKakaoMap({ containerId, lat, lng, level = 3, markerText }) {
  useEffect(() => {
    const loadMap = () => {
      const { kakao } = window;

      kakao.maps.load(() => {
        const container = document.getElementById(containerId);
        if (!container) {
          console.error(`❌ Map container #${containerId} not found`);
          return;
        }

        const options = {
          center: new kakao.maps.LatLng(lat, lng),
          level
        };

        const map = new kakao.maps.Map(container, options);

        // 마커
        const markerPosition = new kakao.maps.LatLng(lat, lng);
        const marker = new kakao.maps.Marker({ position: markerPosition });
        marker.setMap(map);

        // 인포윈도우
        if (markerText) {
          const infowindow = new kakao.maps.InfoWindow({
            content: `<div style="width:150px;text-align:center;padding:6px 0;font-size:14px;">${markerText}</div>`
          });
          infowindow.open(map, marker);
        }
      });
    };

    if (window.kakao && window.kakao.maps) {
      loadMap();
    } else {
      const script = document.createElement("script");
      script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${import.meta.env.VITE_KAKAOMAP_API}&autoload=false`;
      script.async = true;
      script.onload = loadMap;
      document.head.appendChild(script);
    }
  }, [containerId, lat, lng, level, markerText]);
}
