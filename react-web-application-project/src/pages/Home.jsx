import { useEffect, useState } from "react";
import { fetchWeather } from "../utils/fetchWeather";
import SearchBar from "../components/SearchBar.jsx";

export default function Home() {

    const [city, setCity] = useState("");

    async function handleSearch() {
        const apiKey = "db44f9a347ae6d30a474cc4145df1c5e";
        const data = await fetchWeather(`${city}`, apiKey);
        console.log("Search result:", data);
    }

    useEffect(() => {
        async function testAPI() {
            const apiKey = "db44f9a347ae6d30a474cc4145df1c5e";
            const data = await fetchWeather("New York", apiKey);
            console.log("Weather test:", data);
        }

        testAPI();
    }, []);

    return (
        <div>
            <h1>Homepage</h1>
            <SearchBar
                city={city}
                setCity={setCity}
                handleSearch={handleSearch}
            />
        </div>
    );
}