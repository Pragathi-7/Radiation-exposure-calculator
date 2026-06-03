import { useState } from "react";

function ShieldingPanel({ dose }) {

  const [material, setMaterial] =
    useState("Lead");

  const [thickness, setThickness] =
    useState(10);

  const shieldingFactors = {
    Lead: 0.12,
    Concrete: 0.45,
    Steel: 0.30,
    Water: 0.65
  };

  const reduction =
    Math.min(
      99,
      (
        (1 -
          Math.pow(
            shieldingFactors[material],
            thickness / 10
          )
        ) * 100
      ).toFixed(1)
    );

  const adjustedDose =
    (
      dose *
      (1 - reduction / 100)
    ).toFixed(2);

  return (
    <div className="glass shielding-panel">

      <h2>🛡 Shielding Analysis</h2>

      <div className="shield-grid">

        <div className="input-group">
          <label>Shield Material</label>

          <select
            value={material}
            onChange={(e) =>
              setMaterial(
                e.target.value
              )
            }
          >
            <option>Lead</option>
            <option>Concrete</option>
            <option>Steel</option>
            <option>Water</option>
          </select>
        </div>

        <div className="input-group">
          <label>
            Thickness: {thickness} cm
          </label>

          <input
            type="range"
            min="0"
            max="50"
            value={thickness}
            onChange={(e) =>
              setThickness(
                Number(
                  e.target.value
                )
              )
            }
          />
        </div>

      </div>

      <div className="shield-results">

        <div className="shield-card">
          <h3>
            {reduction}%
          </h3>
          <p>
            Radiation Reduction
          </p>
        </div>

        <div className="shield-card">
          <h3>
            {adjustedDose} mSv
          </h3>
          <p>
            Adjusted Dose
          </p>
        </div>

      </div>

    </div>
  );
}

export default ShieldingPanel;