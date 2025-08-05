import { useEffect, useState } from 'react';
import './App.css'

function App() {
  const [platformMetrics, setPlatformMetrics] = useState(null);
  const [overallMetrics, setOverallMetrics] = useState(null);
  const [errorMode, setErrorMode] = useState(false);
  useEffect(() => {
    const fetchPlatformMetrics = async () => {
      const primaryUrl = errorMode
        ? "https://candidate-001-powerofaum-module-metrics.onrender.com/api/platform-commission-metrics?error=true"
        : "https://candidate-001-powerofaum-module-metrics.onrender.com/api/platform-commission-metrics";

      const fallbackUrl = errorMode
        ? "http://localhost:5000/api/platform-commission-metrics?error=true"
        : "http://localhost:5000/api/platform-commission-metrics";

      try {
        const res = await fetch(primaryUrl);
        const data = await res.json();
        setPlatformMetrics(data);
      } catch (err) {
        try {
          const res = await fetch(fallbackUrl);
          const data = await res.json();
          setPlatformMetrics(data);
        } catch {
          setPlatformMetrics({ success: false, error: "Failed to fetch platform metrics from both servers" });
        }
      }
    };

    const fetchOverallMetrics = async () => {
      const primaryUrl = errorMode
        ? "https://candidate-001-powerofaum-module-metrics.onrender.com/api/overall-metrics?error=true"
        : "https://candidate-001-powerofaum-module-metrics.onrender.com/api/overall-metrics";

      const fallbackUrl = errorMode
        ? "http://localhost:5000/api/overall-metrics?error=true"
        : "http://localhost:5000/api/overall-metrics";

      try {
        const res = await fetch(primaryUrl);
        const data = await res.json();
        setOverallMetrics(data);
      } catch (err) {
        try {
          const res = await fetch(fallbackUrl);
          const data = await res.json();
          setOverallMetrics(data);
        } catch {
          setOverallMetrics({ success: false, error: "Failed to fetch overall metrics from both servers" });
        }
      }
    };

    fetchPlatformMetrics();
    fetchOverallMetrics();
  }, [errorMode]);

  return (
    <div className="container">
      <h1>Admin Metrics Dashboard Stub</h1>

      <button className="toggle-button" onClick={() => setErrorMode(!errorMode)}>
        {errorMode ? " Switch to Success Mode" : "Switch to Error Mode"}
      </button>

      <div className="metric-section">
        <h2>Platform Commission Metrics</h2>
        {platformMetrics ? (
          platformMetrics.success ? (
            <div className="metric-card">
              <p>Total Gross Revenue: ${(platformMetrics.totalGrossRevenueCents / 100).toLocaleString()}</p>
              <p>Total Commission: ${(platformMetrics.totalCommissionCents / 100).toLocaleString()}</p>
            </div>
          ) : (
            <div className="error">{platformMetrics.error}</div>
          )
        ) : null}
      </div>

      <div className="metric-section">
        <h2> Overall Metrics</h2>
        {overallMetrics ? (
          overallMetrics.success ? (
            <div className="metric-card">
              <p>Total Users: {overallMetrics.totalUsers}</p>
              <p>Total Subscriptions: {overallMetrics.totalSubscriptions}</p>
              <p>Total Add-On Sales: {overallMetrics.totalAddOnSales}</p>
              <p>Total Pro Trials: {overallMetrics.totalProTrials}</p>
            </div>
          ) : (
            <div className="error">{overallMetrics.error}</div>
          )
        ) : null}
      </div>
    </div>
  );
}

export default App;

