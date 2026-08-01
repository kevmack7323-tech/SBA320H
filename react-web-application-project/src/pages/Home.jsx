import { useEffect, useState } from "react";
import { fetchWeather } from "../utils/fetchWeather";
import SearchBar from "../components/SearchBar.jsx";
import TrendSummary from "../components/TrendSummary.jsx";
import calculateTrends from "../utils/calculateTrends";
import OpinionForm from "../components/OpinionForm.jsx";
import "../App.css"

export default function Home() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [trends, setTrends] = useState(null);

    async function handleSearch() {
        const apiKey = "db44f9a347ae6d30a474cc4145df1c5e";
        const data = await fetchWeather(`${city}`, apiKey);
        console.log("Search result:", data);

        if (data.error) {
            console.log("Error:", data.error);
            return;
        }

        setWeather(data);
        console.log("Weather object:", data);
        console.log("Current object:", data.current);

        const trendResults = calculateTrends(data.forecast.list);
        setTrends(trendResults);
    }


    return (
        <div>
            <h1>Homepage</h1>
            <SearchBar
                city={city}
                setCity={setCity}
                handleSearch={handleSearch}
            />
            {weather && trends && (
                <>
                    <TrendSummary weather={weather.current} trends={trends} />
                    <OpinionForm />
                </>
            )}
        </div>
    );
}