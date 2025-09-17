import React, { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import Alerts from "./components/Alerts";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/payments")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Merchant Dashboard</h1>
      {data ? (
        <>
          <Dashboard data={data} />
          <Alerts data={data} />
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default App;
