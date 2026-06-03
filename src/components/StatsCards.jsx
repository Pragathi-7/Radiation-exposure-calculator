function StatsCards({
  dose,
  risk,
  radiationType,
  safeDuration
}) {
  const riskClass =
    risk === "SAFE"
      ? "safe"
      : risk === "CAUTION"
      ? "caution"
      : risk === "WARNING"
      ? "warning"
      : "danger";

  return (
    <div className="stats-grid">

      <div className="stat-card glass">
        <h2>{dose.toFixed(2)} mSv</h2>
        <p>Current Exposure</p>
      </div>

      <div className={`stat-card glass ${riskClass}`}>
        <h2>{risk}</h2>
        <p>Risk Level</p>
      </div>

      <div className="stat-card glass">
        <h2>{radiationType}</h2>
        <p>Radiation Type</p>
      </div>

      <div className="stat-card glass">
        <h2>{safeDuration}</h2>
        <p>Safe Duration</p>
      </div>

    </div>
  );
}

export default StatsCards;