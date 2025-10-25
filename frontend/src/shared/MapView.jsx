import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet’s default marker icons in React
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({ iconUrl, shadowUrl });
L.Marker.prototype.options.icon = DefaultIcon;

export default function MapView({ lat, lon, trail = [] }) {
  const [position, setPosition] = useState([20.5937, 78.9629]); // default India center

  useEffect(() => {
    if (lat && lon) setPosition([lat, lon]);
  }, [lat, lon]);

  return (
    <MapContainer
      center={position}
      zoom={lat && lon ? 15 : 5}
      style={{ width: "100%", height: "100%" }}
    >
      {/* OpenStreetMap Tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Marker at tourist position */}
      <Marker position={position}>
        <Popup>You are here</Popup>
      </Marker>

      {/* Trail line */}
      {trail.length > 1 && <Polyline positions={trail} color="blue" />}
    </MapContainer>
  );
}
