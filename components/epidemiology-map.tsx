"use client";

import "leaflet/dist/leaflet.css";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import { amostras } from "@/lib/sample-data";

const positions: Record<string, [number, number]> = {
  Pinheiros: [-23.566, -46.701], Mooca: [-23.56, -46.596], Cambuí: [-22.899, -47.055], Gonzaga: [-23.966, -46.333], Centro: [-23.694, -46.565], Cecap: [-23.445, -46.497]
};

export default function EpidemiologyMap() {
  return (
    <MapContainer center={[-23.56, -46.63]} zoom={9} scrollWheelZoom className="z-0">
      <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {amostras.map((sample) => {
        const position = positions[sample.bairro] ?? [-23.56, -46.63];
        return (
          <CircleMarker key={sample.id} center={position} radius={sample.fator_rh === "Negativo" ? 16 : 10} pathOptions={{ color: sample.grupo_abo === "O" ? "#b91c1c" : "#0f2a4a", fillOpacity: 0.55 }}>
            <Popup><strong>{sample.bairro}</strong><br />{sample.municipio}<br />ABO/Rh: {sample.grupo_abo} {sample.fator_rh}</Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
