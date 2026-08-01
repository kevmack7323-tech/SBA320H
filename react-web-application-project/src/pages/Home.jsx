import { useEffect } from "react";
import { fetchWeather } from "../utils/fetchWeather";

export default function Home() {

    useEffect(() => {
        async function testAPI() {
            const apiKey = "db44f9a347ae6d30a474cc4145df1c5e";
            const data = await fetchWeather("New York", apiKey);
            console.log("Weather test:", data);
        }

        testAPI();
    }, []);

    return(
        <div>
            <h1>Homepage</h1>
        </div>
    );
}