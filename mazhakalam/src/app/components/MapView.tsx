"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function Mapview() {
  <MapContainer
    center={[11.2588, 75.7804]} // Kozhikode
    zoom={10}
    style={{ height: "100vh", width: "100%" }}
  >
    <TileLayer
      attribution="&copy; OpenStreetMap Contributors"
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={[11.2588, 75.7804]}>
      <Popup>Kozhikode</Popup>
    </Marker>
  </MapContainer>;
}
