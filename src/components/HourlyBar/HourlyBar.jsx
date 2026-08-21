import "./HourlyBar.css";
import { getWeatherAssets } from "../main-card/weatherAssets";

export default function HourlyBar({ hourly }) {
  if (!hourly?.length) return null;

  const slots = hourly.slice(0, 24);

  const fmtTime = (unix) => {
    const d = new Date(unix * 1000);
    const h = d.getHours();
    const suffix = h >= 12 ? "PM" : "AM";
    const display = h % 12 || 12;
    return `${display} ${suffix}`;
  };

  const isDay = (unix) => {
    const h = new Date(unix * 1000).getHours();
    return h >= 6 && h < 20;
  };

  return (
    <div className="hourly-bar">
      <div className="hourly-bar__list">
        {slots.map((slot, i) => {
          const { icon } = getWeatherAssets(slot.weather[0].id, isDay(slot.dt));
          const precip = slot.pop != null ? Math.round(slot.pop * 100) : 0;

          return (
            <div key={slot.dt} className="hourly-bar__item">
              <span className="hourly-bar__temp">{Math.round(slot.main.temp)}°</span>
              {precip > 0 ? (
                <span className="hourly-bar__precip">{precip}%</span>
              ) : (
                <div className="hourly-bar__precip-placeholder" />
              )}
              <img
                src={icon}
                alt={slot.weather[0].description}
                className="hourly-bar__icon"
              />
              <span className="hourly-bar__time">{i === 0 ? "Now" : fmtTime(slot.dt)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}