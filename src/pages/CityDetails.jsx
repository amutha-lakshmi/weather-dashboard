import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getForecast } from "../api/weatherService";
import TemperatureChart from "../components/TemperatureChart";

export default function CityDetails() {
  const { name } = useParams();
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchForecast = async () => {
    try {
      const data = await getForecast(name);
      setForecast(data.list);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, [name]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{name} Forecast (5 Days)</h1>

      {/* Forecast Cards */}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {forecast.slice(0, 8).map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              margin: "10px",
              borderRadius: "10px",
              width: "200px"
            }}
          >
            <p>{item.dt_txt}</p>

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <p>Temp: {item.main.temp}°C</p>
            <p>Humidity: {item.main.humidity}%</p>
            <p>Pressure: {item.main.pressure}</p>
            <p>Wind: {item.wind.speed} m/s</p>
          </div>
        ))}
      </div>

      {/* Temperature Trend Chart */}
      <TemperatureChart data={forecast.slice(0, 10)} />
    </div>
  );
}