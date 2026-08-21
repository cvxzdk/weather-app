import "./ToggleMenu.css";
import HomeIcon from "../../assets/icons/ui/home.svg";
import CalendarIcon from "../../assets/icons/ui/calendar.svg";
import RadarIcon from "../../assets/icons/ui/radar.svg";
import NewsIcon from "../../assets/icons/ui/news.svg";
import PinIcon from "../../assets/icons/ui/pin.svg";
import { useRef, useEffect, useState, useCallback } from "react";

export default function ToggleMenu({ isOpen, onClose, onCitySelect }) {
  const menuRef = useRef(null);
  const onCitySelectRef = useRef(onCitySelect);
  const [isLocating, setIsLocating] = useState(false);
  const [locationInfo, setLocationInfo] = useState(null);
  const [locationError, setLocationError] = useState(false);

  useEffect(() => {
    onCitySelectRef.current = onCitySelect;
  }, [onCitySelect]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const controller = new AbortController();

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setIsLocating(true);
        setLocationError(false);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`,
            { signal: controller.signal }
          );
          const data = await res.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown";
          const country = data.address.country_code?.toUpperCase();
          const postcode = data.address.postcode || null;
          setLocationInfo({ city, country, postcode });
          onCitySelectRef.current?.({
            name: city,
            country,
            lat: coords.latitude,
            lon: coords.longitude,
          });
        } catch (err) {
          if (err.name !== "AbortError") {
            console.error(err);
            setLocationError(true);
          }
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.error(err);
        setLocationError(true);
      }
    );

    return () => controller.abort();
  }, []);

  const getLocation = useCallback(() => {
    if (!navigator.geolocation || isLocating) return;

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setIsLocating(true);
        setLocationError(false);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`
          );
          const data = await res.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown";
          const country = data.address.country_code?.toUpperCase();
          const postcode = data.address.postcode || null;
          setLocationInfo({ city, country, postcode });
          onCitySelectRef.current?.({
            name: city,
            country,
            lat: coords.latitude,
            lon: coords.longitude,
          });
        } catch (err) {
          console.error(err);
          setLocationError(true);
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        console.error(err);
        setLocationError(true);
      }
    );
  }, [isLocating]);

  const locationLabel = isLocating
    ? "Locating..."
    : locationError
    ? "Location unavailable"
    : "Current location";

  return (
    <>
      {isOpen && <div className="sidemenu-overlay" onClick={onClose} />}
      <div className={`sidemenu ${isOpen ? "sidemenu--open" : ""}`} ref={menuRef}>
        <nav className="sidemenu__nav">
          <a href="/" className="sidemenu__item">
            <img src={HomeIcon} alt="" />
            <span>Home</span>
          </a>
          <a href="/forecast" className="sidemenu__item">
            <img src={CalendarIcon} alt="" />
            <span>Forecast</span>
          </a>
          <a href="/radar" className="sidemenu__item">
            <img src={RadarIcon} alt="" />
            <span>Radar</span>
          </a>
          <a href="/news" className="sidemenu__item">
            <img src={NewsIcon} alt="" />
            <span>News</span>
          </a>
        </nav>
        <div className="sidemenu__footer">
          <div className="sidemenu__location-row">
            <div className="sidemenu__location-left">
              <img src={PinIcon} alt="" />
              {locationInfo && !locationError ? (
                <div className="sidemenu__location-info">
                  <span className="sidemenu__location-city">
                    {locationInfo.city}, {locationInfo.country}
                  </span>
                  <span className="sidemenu__location-zip">
                    {locationInfo.postcode ?? "—"}
                  </span>
                </div>
              ) : (
                <span
                  className={`sidemenu__location-placeholder${
                    locationError ? " sidemenu__location-placeholder--error" : ""
                  }`}
                >
                  {locationLabel}
                </span>
              )}
            </div>
            <button
              className={`sidemenu__refresh-btn${
                isLocating ? " sidemenu__refresh-btn--spinning" : ""
              }`}
              onClick={getLocation}
              disabled={isLocating}
              aria-label="Refresh location"
            >
              ↻
            </button>
          </div>
        </div>
      </div>
    </>
  );
}