import axios from "axios";

const API_KEY = "a3fdf7c5b43676bb0c5b865da9e49f7e"
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

export const getCurrentWeather = async (city, unit = "metric") => {
  const res = await axios.get(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
  );
  return res.data;
};

export const getForecast = async (city, unit = "metric") => {
  const res = await axios.get(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
  );
  return res.data;
};

export const searchCity = async (query) => {
  const res = await axios.get(
    `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`
  );
  return res.data;
};