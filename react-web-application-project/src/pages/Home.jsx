import { useEffect, useState } from "react";
import { fetchWeather } from "../utils/fetchWeather";
import SearchBar from "../components/SearchBar.jsx";
import TrendSummary from "../components/TrendSummary.jsx";
import calculateTrends from "../utils/calculateTrends";
import OpinionForm from "../components/OpinionForm.jsx";
import HourlyScroll from "../components/HourlyScroll.jsx";
import "../App.css";
import InstructorGate from "../components/InstructorGate.jsx";

export default function Home() {

  const [authorized, setAuthorized] = useState(null);
  const [weather, setWeather] = useState(null);
  const [trends, setTrends] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [sunset, setSunset] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  async function handleCitySelect(city) {
    console.log("CITY OBJECT RECEIVED:", JSON.stringify(city, null, 2));

    const apiKey = "db44f9a347ae6d30a474cc4145df1c5e";

    const data = await fetchWeather({ lat: city.lat, lon: city.lon }, apiKey);

    if (data.error) {
      console.log("Error:", data.error);
      return;
    }

    setWeather(data);

    const trendResults = calculateTrends(data.forecast.list);
    setTrends(trendResults);

    const hourlyData = data.forecast.list.map(item => {
      const date = new Date(item.dt * 1000);
      const hour = date.getHours();

      const formattedHour =
        hour === 0
          ? "12 AM"
          : hour < 12
          ? `${hour} AM`
          : hour === 12
          ? "12 PM"
          : `${hour - 12} PM`;

      return {
        time: formattedHour,
        temp: item.main.temp,
        desc: item.weather[0].main
      };
    });

    setHourly(hourlyData);

    const sunsetTime = data.current.sys.sunset * 1000;
    setSunset(sunsetTime);
  }

  if(!authorized){
    return <InstructorGate onAuthorize={() => setAuthorized(true)}/>;
  }

  return (
    <div>
      <h1>Homepage</h1>
      <SearchBar onCitySelect={handleCitySelect} />

      {weather && trends && (
        <>
          <TrendSummary weather={weather.current} trends={trends} />
          <HourlyScroll
            hourly={hourly}
            sunset={sunset}
            onDarkMode={setDarkMode}
          />
          <OpinionForm />
        </>
      )}
    </div>
  );
}