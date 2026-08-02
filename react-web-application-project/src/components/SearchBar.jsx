import { useState } from "react";

export default function SearchBar({ onCitySelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  async function fetchCities(value) {
    setQuery(value);

    if (value.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          value
        )}&limit=5&appid=db44f9a347ae6d30a474cc4145df1c5e`
      );

      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.log(err);
    }
  }

  function handleSelect(city) {
    setQuery(city.name);
    setSuggestions([]);
    setError("");
    onCitySelect({
      name: city.name,
      lat: city.lat,
      lon: city.lon
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!suggestions.length) {
      setError("City not found.");
      return;
    }

    const exactMatch = suggestions.find(
      s => s.name.toLowerCase() === query.toLowerCase()
    );

    if (exactMatch) {
      handleSelect(exactMatch);
      return;
    }

    setError("Please select a city from the list.");
  }

  return (
    <div className="search-bar-wrapper">
      <form onSubmit={handleSubmit} className="search-bar">
        <input
          type="text"
          value={query}
          onChange={e => fetchCities(e.target.value)}
          placeholder="Search city..."
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((city, index) => (
            <li key={index} onClick={() => handleSelect(city)}>
              {city.name}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}