const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const GEO_URL = "https://api.openweathermap.org/geo/1.0/direct";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

export async function fetchSuggestions(query) {
  const res = await fetch(`${GEO_URL}?q=${query}&limit=5&appid=${API_KEY}`);
  return res.json();
}

export async function fetchWeather(lat, lon) {
  const res = await fetch(
    `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
  return res.json();
}

export async function fetchForecast(lat, lon) {
  const res = await fetch(
    `${FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&cnt=40`
  );
  const data = await res.json();
  return data.list;
}