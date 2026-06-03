import { useState } from "react";

import Hero from "./components/hero";
import StatsCards from "./components/StatsCards";
import InputPanel from "./components/InputPanel";
import HealthPanel from "./components/HealthPanel";
import ShieldingPanel from "./components/ShieldingPanel";

import "./styles/dashboard.css";

function App() {
  const [dose, setDose] = useState(0);

  const [risk, setRisk] = useState("SAFE");

  const [radiationType, setRadiationType] =
    useState("Gamma");

  const [safeDuration, setSafeDuration] =
    useState("∞");

  return (
    <div className="dashboard">

      <Hero />

      <StatsCards
        dose={dose}
        risk={risk}
        radiationType={radiationType}
        safeDuration={safeDuration}
      />

      <InputPanel
        setDose={setDose}
        setRisk={setRisk}
        setRadiationType={setRadiationType}
        setSafeDuration={setSafeDuration}
      />

      <HealthPanel
        dose={dose}
      />

      <ShieldingPanel
        dose={dose}
      />

    </div>
  );
}

export default App;