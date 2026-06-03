function HealthPanel({ dose }) {

  let effect = "";
  let recommendation = "";

  if (dose < 1) {
    effect = "Normal background radiation level";
    recommendation = "No immediate concern";
  }
  else if (dose < 10) {
    effect = "Slight increase in radiation exposure";
    recommendation = "Monitor exposure";
  }
  else if (dose < 50) {
    effect = "Elevated exposure detected";
    recommendation = "Limit exposure duration";
  }
  else {
    effect = "High radiation exposure";
    recommendation = "Increase distance and shielding immediately";
  }

  return (
    <div className="glass health-panel">

      <h2>🩺 Health Impact Analysis</h2>

      <div className="health-content">

        <div className="health-card">
          <h3>Estimated Effect</h3>
          <p>{effect}</p>
        </div>

        <div className="health-card">
          <h3>Recommendation</h3>
          <p>{recommendation}</p>
        </div>

      </div>

    </div>
  );
}

export default HealthPanel;