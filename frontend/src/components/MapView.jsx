import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from "react-leaflet";

const MAP_CENTER = [3.425, -76.5]; // Cali, Aguablanca approximate
const ZOOM = 14;

const generatePoints = () => {
  const points = [];
  for (let i = 0; i < 40; i++) {
    points.push({
      id: i,
      lat: MAP_CENTER[0] + (Math.random() - 0.5) * 0.06,
      lng: MAP_CENTER[1] + (Math.random() - 0.5) * 0.06,
      baseRisk: Math.random(),
    });
  }
  return points;
};

const HeatmapOverlay = ({ time, rainIntensity, points }) => {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
  }, [map]);

  return (
    <>
      {points.map((pt) => {
        const timeFactor = time / 100;
        const rainMultiplier =
          rainIntensity === "extreme"
            ? 1.5
            : rainIntensity === "medium"
              ? 1
              : 0.5;
        let currentRisk = pt.baseRisk * timeFactor * rainMultiplier;

        let color = "#3B82F6"; // Blue
        let radius = 5 + currentRisk * 30;
        let opacity = currentRisk > 0.05 ? 0.6 : 0;

        if (currentRisk > 0.8) {
          color = "#EF4444"; // Red
          opacity = 0.8;
        } else if (currentRisk > 0.5) {
          color = "#F59E0B"; // Orange
          opacity = 0.7;
        }

        return (
          <CircleMarker
            key={pt.id}
            center={[pt.lat, pt.lng]}
            radius={radius}
            pathOptions={{
              color: color,
              fillColor: color,
              fillOpacity: opacity,
              weight: 0,
            }}
          >
            <Popup>
              <div className="text-gray-800">
                <strong>Sensor #{pt.id}</strong>
                <br />
                Nivel Riesgo: {(currentRisk * 100).toFixed(1)}%
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </>
  );
};

export default function MapView({ simulationState, time, rainIntensity }) {
  const [points] = useState(generatePoints());

  return (
    <div className="absolute inset-0 bg-[#071628] z-0">
      <MapContainer
        center={MAP_CENTER}
        zoom={ZOOM}
        style={{ height: "100%", width: "100%", background: "#071628" }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution="&copy; CARTO"
        />
        <HeatmapOverlay
          time={time}
          rainIntensity={rainIntensity}
          points={points}
        />
      </MapContainer>

      {simulationState === "critical" && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-red-600/90 text-white px-8 py-3 rounded-full font-bold shadow-2xl shadow-red-500/50 animate-bounce pointer-events-none z-[1000] border-2 border-white/20">
          ¡INUNDACIÓN CRÍTICA DETECTADA!
        </div>
      )}
    </div>
  );
}
