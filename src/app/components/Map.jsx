"use client";

import L from "leaflet";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

const customIcon = L.icon({
  iconUrl: "/stores/images1.png",
  iconSize: [40, 40], // eni, bo'yi
  iconAnchor: [20, 40], // markerning xaritadagi nuqtasi
  popupAnchor: [0, -40], // popup qayerdan ochilishi
});

export default function Map() {
  return (
    <MapContainer 
      center={[41.3111, 69.2797]}
      zoom={6}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker
        position={[41.3111, 69.2797]}
        icon={customIcon}
      />
    </MapContainer>
  );
}