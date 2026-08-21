import "./Navbar.css";
import Logo from "../../assets/icons/brand/logo.svg";
import MenuIcon from "../../assets/icons/ui/menu.svg";
import { useState, useEffect, useRef } from "react";
import { fetchSuggestions } from "../../services/weatherApi";
import ToggleMenu from "../toggle-menu/ToggleMenu";

export default function Navbar({ onCitySelect }) {
  const [isOpen, setIsOpen]           = useState(false);
  const [query, setQuery]             = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading]     = useState(false);
  const dropdownRef                   = useRef(null);

  const visibleSuggestions = query.trim().length < 2 ? [] : suggestions;

  useEffect(() => {
    if (query.trim().length < 2) return;
    const timeout = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await fetchSuggestions(query);
        setSuggestions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 350);
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    setQuery(city.name);
    setSuggestions([]);
    onCitySelect(city);
  };

  return (
    <>
      <ToggleMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <nav className="navbar">
        <div className="navbar__left">
          <button className="menu-toggle-icon" onClick={() => setIsOpen(!isOpen)}>
            <img src={MenuIcon} alt="Toggle menu" />
          </button>
          <button className="home-button">
            <img src={Logo} alt="Logo" />
            <h3>Weather</h3>
          </button>
        </div>

        <div className="search-wrapper" ref={dropdownRef}>
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {(visibleSuggestions.length > 0 || isLoading) && (
            <ul className="suggestions-dropdown">
              {isLoading && <li className="suggestions-loading">Loading...</li>}
              {visibleSuggestions.map((city) => (
                <li
                  key={`${city.name}-${city.country}`}
                  className="suggestions-item"
                  onMouseDown={() => handleSelect(city)}
                >
                  <span className="suggestions-city">{city.name}</span>
                  <span className="suggestions-meta">
                    {city.state ? `${city.state}, ` : ""}{city.country}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </>
  );
}