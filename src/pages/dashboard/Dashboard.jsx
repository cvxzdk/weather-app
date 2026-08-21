import { useState } from "react";
import Navbar from "../../components/Navbar";
import MainCard from "../../components/main-card/MainCard";
import HourlyBar from "../../components/HourlyBar";
import { fetchWeather, fetchForecast } from "../../services/weatherApi";
import "./Dashboard.css";

export default function Dashboard() {
  const [weather, setWeather] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCitySelect = async (city) => {
    setLoading(true);
    try {
      const [weatherData, hourlyData] = await Promise.all([
        fetchWeather(city.lat, city.lon),
        fetchForecast(city.lat, city.lon),
      ]);
      setWeather(weatherData);
      setHourly(hourlyData);
    } catch (err) {
      console.error("Failed to fetch weather:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <Navbar onCitySelect={handleCitySelect} />
      <main className="dashboard__content">
        {loading && <p className="dashboard__loading">Loading...</p>}
        {weather && !loading && (
          <>
            <MainCard weather={weather} />
            <HourlyBar hourly={hourly} />
          </>
        )}
        {!weather && !loading && (
          <p className="dashboard__placeholder">Search for a city to see the weather.</p>
        )}
      </main>
    </div>
  );
}