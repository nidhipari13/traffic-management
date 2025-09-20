import React, { useState, useEffect } from "react";
import socket from "./services/Socket";
import MapDisplay from "./Components/MapDisplay";
import "./App.css";

function App() {
  const [trafficData, setTrafficData] = useState([]);

  useEffect(() => {
    socket.on("trafficUpdate", (data) => setTrafficData(data));
    return () => socket.off("trafficUpdate");
  }, []);

  return (
    <div className="container">
      <div className="header">🚦 Real-Time Traffic Management</div>

      <div className="dashboard">
        {trafficData.map((item, i) => (
          <div key={i} className="traffic-item">
            <span>{item.route}</span>
            <span className={`status ${item.status}`}>{item.status}</span>
          </div>
        ))}
      </div>

      <div className="map-wrapper">
        <MapDisplay trafficData={trafficData} />
      </div>
    </div>
  );
}

export default App;
