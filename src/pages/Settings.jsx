import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

export default function Settings() {
  const { unit, toggleUnit } = useContext(SettingsContext);

  return (
    <div className="container">
      <h1>Settings</h1>

      <div style={{ marginTop: "20px" }}>
        <h3>Temperature Unit</h3>

        <button
          onClick={toggleUnit}
          style={{
            padding: "12px 20px",
            marginTop: "10px",
            borderRadius: "10px",
            border: "none",
            background: "#4CAF50",
            color: "white",
            cursor: "pointer"
          }}
        >
          Switch to {unit === "metric" ? "Fahrenheit" : "Celsius"}
        </button>

        <p style={{ marginTop: "10px" }}>
          Current: {unit === "metric" ? "Celsius (°C)" : "Fahrenheit (°F)"}
        </p>
      </div>
    </div>
  );
}