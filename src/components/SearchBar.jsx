import { useState } from "react";
import { searchCity } from "../api/weatherService";

export default function SearchBar({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    try {
      const data = await searchCity(value);
      setResults(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <input
        type="text"
        placeholder="Search city..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        style={{
          padding: "12px 15px",
          width: "300px",
          borderRadius: "10px",
          border: "1px solid rgba(255,255,255,0.2)",
          background: "rgba(255,255,255,0.05)",
          color: "white",
          outline: "none"
        }}
      />

      {results.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "50px",
            width: "300px",
            background: "#1f1f2e",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 5px 15px rgba(0,0,0,0.4)",
            zIndex: 1000
          }}
        >
          {results.map((city, index) => (
            <div
              key={index}
              onMouseDown={() => {
                onSelectCity(city.name);
                setQuery("");
                setResults([]);
              }}
              style={{
                padding: "12px",
                cursor: "pointer",
                borderBottom: "1px solid rgba(255,255,255,0.05)"
              }}
            >
              {city.name}, {city.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}