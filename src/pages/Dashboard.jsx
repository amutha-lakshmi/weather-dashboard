import { useEffect, useState, useContext } from "react";
import { getCurrentWeather } from "../api/weatherService";
import CityCard from "../components/CityCard";
import SearchBar from "../components/SearchBar";
import { SettingsContext } from "../context/SettingsContext";

export default function Dashboard() {
  const { unit } = useContext(SettingsContext);

  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("cities");
    return saved
      ? JSON.parse(saved)
      : ["Chennai", "Delhi", "Mumbai", "Bangalore"];
  });

  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    try {
      setLoading(true);

      const results = await Promise.all(
        cities.map((city) => getCurrentWeather(city, unit))
      );

      setWeatherData(results);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const addCity = (city) => {
    if (!cities.includes(city)) {
      const updated = [...cities, city];
      setCities(updated);
      localStorage.setItem("cities", JSON.stringify(updated));
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [cities, unit]);

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>

      <SearchBar onSelectCity={addCity} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          marginTop: "30px"
        }}
      >
        {loading
          ? Array(4).fill(0).map((_, i) => <div key={i} className="skeleton" />)
          : weatherData.map((city) => (
              <CityCard key={city.id} data={city} unit={unit} />
            ))}
      </div>
    </div>
  );
}