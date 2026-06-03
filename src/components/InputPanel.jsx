import { useState } from "react";

function InputPanel({
  setDose,
  setRisk,
  setRadiationType,
  setSafeDuration
}) {
  const [material, setMaterial] = useState("Uranium-235");
  const [activity, setActivity] = useState(2000);
  const [distance, setDistance] = useState(100);
  const [time, setTime] = useState(12);

  const radiationData = {
    "Uranium-235": "Alpha",
    "Cesium-137": "Gamma",
    "Cobalt-60": "Gamma",
    "Iodine-131": "Beta + Gamma",
    "Radium-226": "Alpha + Gamma"
  };

  const calculateDose = () => {
    const calculatedDose =
      (activity * time) /
      (distance * distance);

    setDose(calculatedDose);

    setRadiationType(
      radiationData[material]
    );

    let duration = "";

    if (calculatedDose < 1) {
      duration = "Unlimited";
    }
    else if (calculatedDose < 5) {
      duration = "8 Hours";
    }
    else if (calculatedDose < 20) {
      duration = "1 Hour";
    }
    else if (calculatedDose < 50) {
      duration = "15 Minutes";
    }
    else {
      duration = "Immediate Exit";
    }

    setSafeDuration(duration);

    if (calculatedDose < 1) {
      setRisk("SAFE");
    }
    else if (calculatedDose < 10) {
      setRisk("CAUTION");
    }
    else if (calculatedDose < 50) {
      setRisk("WARNING");
    }
    else {
      setRisk("DANGER");
    }
  };

  return (
    <div className="glass input-panel">

      <h2>☢ Source Configuration</h2>

      <div className="form-grid">

        <div className="input-group">
          <label>Radioactive Material</label>

          <select
            value={material}
            onChange={(e) =>
              setMaterial(e.target.value)
            }
          >
            <option>Uranium-235</option>
            <option>Cesium-137</option>
            <option>Cobalt-60</option>
            <option>Iodine-131</option>
            <option>Radium-226</option>
          </select>
        </div>

        <div className="input-group">
          <label>Activity (Bq)</label>

          <input
            type="number"
            value={activity}
            onChange={(e) =>
              setActivity(Number(e.target.value))
            }
          />
        </div>

        <div className="input-group">
          <label>Distance (cm)</label>

          <input
            type="number"
            value={distance}
            onChange={(e) =>
              setDistance(Number(e.target.value))
            }
          />
        </div>

        <div className="input-group">
          <label>Exposure Time (min)</label>

          <input
            type="number"
            value={time}
            onChange={(e) =>
              setTime(Number(e.target.value))
            }
          />
        </div>

      </div>

      <button
        className="calculate-btn"
        onClick={calculateDose}
      >
        Calculate Exposure
      </button>

    </div>
  );
}

export default InputPanel;