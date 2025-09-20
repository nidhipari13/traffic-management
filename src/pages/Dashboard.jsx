import React from "react";

const DashboardPanel = ({ trafficData }) => (
  <div style={{ padding: "1rem" }}>
    <h2>🚦 Traffic Overview</h2>
    <ul>
      {trafficData.map((item, i) => (
        <li key={i}>
          <strong>{item.route}</strong> – {item.status}
        </li>
      ))}
    </ul>
  </div>
);

export default DashboardPanel;
