import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "./App.css";
import MilitaryOSMLayer from "./MilitaryLayer";

function SetView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

export default function App() {
  const center = [52.069167, 19.480556];
  const zoom = 7;

  return (
    <div className="app-container">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true}>
        <SetView center={center} zoom={zoom} />
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MilitaryOSMLayer />
      </MapContainer>
    </div>
  );
}