import calculateTrends from "../utils/calculateTrends";

export default function TrendSummary({ weather, trends }) {
    return (
        <div className="trend-summary">
            <h2>Weather Summary for {weather.name}</h2>

            <p><strong>Temperature:</strong> {weather.main.temp}°F</p>
            <p><strong>Feels Like:</strong> {weather.main.feels_like}°F</p>
            <p><strong>Condition:</strong> {weather.weather[0].description}</p>
            <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
            <p><strong>Wind Speed:</strong> {weather.wind.speed} mph</p>

            <h3>Forecast Trends</h3>
            <p><strong>Temperature Trend:</strong> {trends.tempTrend}</p>
            <p><strong>Humidity Trend:</strong> {trends.humidityTrend}</p>
            <p><strong>Wind Trend:</strong> {trends.windTrend}</p>

        </div>
    )
}