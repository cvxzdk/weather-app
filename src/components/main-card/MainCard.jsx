import { useState, useEffect, useMemo } from "react";
import "./MainCard.css";
import { getWeatherAssets } from "./weatherAssets";

const fmt = (val) => Math.round(val);

function useCurrentTime() {
  const [time, setTime] = useState(() => Math.floor(Date.now() / 1000));
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(Math.floor(Date.now() / 1000));
    }, 60000);
    return () => clearInterval(interval);
  }, []);
  return time;
}

export default function MainCard({ weather }) {
  const { sys, main, weather: conditions } = weather;
  const condition = conditions[0];
  const now = useCurrentTime();

  const isDay = useMemo(() => now > sys.sunrise && now < sys.sunset, [now, sys.sunrise, sys.sunset]);
  const { icon, background } = getWeatherAssets(condition.id, isDay);

  return (
    <div className="main-card" style={{ backgroundImage: `url(${background})` }}>
      <div className="main-card__overlay" aria-hidden="true" />

      <div className="main-card__content">

        <span className="main-card__now">Now</span>

        <div className="main-card__body">
          {/* LEFT: temp + icon + h/l */}
          <div className="main-card__left">
            <div className="main-card__temp-row">
              <span className="main-card__temp">{fmt(main.temp)}°</span>
              <img
                src={icon}
                alt={condition.description}
                className="main-card__icon"
                width={80}
                height={80}
              />
            </div>
            <div className="main-card__minmax">
              <span>High: {fmt(main.temp_max)}°</span>
              <span>·</span>
              <span>Low: {fmt(main.temp_min)}°</span>
            </div>
          </div>

          {/* RIGHT: condition + feels like */}
          <div className="main-card__right">
            <p className="main-card__description">{condition.description}</p>
            <p className="main-card__feels">Feels like {fmt(main.feels_like)}°</p>
          </div>
        </div>

      </div>
    </div>
  );
}