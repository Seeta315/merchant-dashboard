import React from "react";

function Alerts({ data }) {
  const issues = [];

  if (data.successRate < 95) {
    issues.push("⚠️ Success rate is below 95%");
  }

  if (parseFloat(data.downtime) > 1) {
    issues.push("⚠️ High downtime detected");
  }

  return (
    <div>
      <h2>Real-time Alerts</h2>
      {issues.length === 0 ? <p>✅ No issues detected</p> : (
        <ul>
          {issues.map((i, idx) => <li key={idx}>{i}</li>)}
        </ul>
      )}
    </div>
  );
}

export default Alerts;
