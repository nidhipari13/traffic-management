import React from "react";
import { MapContainer, TileLayer, Circle, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapDisplay = ({ trafficData }) => {
  return (
    <MapContainer
      center={[26.9124, 75.7873]}
      zoom={13}
      style={{ width: "100vw", height: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {trafficData.map((item, i) => (
        <Circle
          key={i}
          center={[item.lat || 26.9124 + i * 0.01, item.lng || 75.7873 + i * 0.01]}
          radius={150}
          pathOptions={{
            color:
              item.status === "Red"
                ? "red"
                : item.status === "Yellow"
                ? "orange"
                : "green",
          }}
        >
          <Popup>
            <strong>{item.route}</strong>
            <br />
            Status: {item.status}
          </Popup>
        </Circle>
      ))}
    </MapContainer>
  );
};

export default MapDisplay;
