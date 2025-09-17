import React from "react";

function Dashboard({ data }) {
  return (
    <div>
      <h2>Payments Overview</h2>
      <p>Success Rate: {data.successRate}%</p>
      <p>Downtime: {data.downtime}</p>
      <h3>Gateways</h3>
      <ul>
        {data.gateways.map((g, i) => (
          <li key={i}>{g.name} → Success: {g.success}, Uptime: {g.uptime}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
