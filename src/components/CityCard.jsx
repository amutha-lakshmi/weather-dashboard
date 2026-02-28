import { useNavigate } from "react-router-dom";

export default function CityCard({ data, unit }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/city/${data.name}`)}
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        padding: "25px",
        cursor: "pointer",
        transition: "0.3s",
        border: "1px solid rgba(255,255,255,0.1)"
      }}
    >
      <h2>{data.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather"
      />

      <h3>
        {data.main.temp} {unit === "metric" ? "°C" : "°F"}
      </h3>

      <p>{data.weather[0].main}</p>
    </div>
  );
}