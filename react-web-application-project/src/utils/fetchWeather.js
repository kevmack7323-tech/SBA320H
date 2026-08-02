export async function fetchWeather(coords, apiKey) {
  const { lat, lon } = coords;

  const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`;
  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`;

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl)
    ]);

    const current = await currentRes.json();
    const forecast = await forecastRes.json();

    if (current.cod !== 200) {
      return { error: current.message };
    }

    if (forecast.cod !== "200") {
      return { error: forecast.message };
    }

    return {
      current,
      forecast
    };
  } catch (err) {
    return { error: "Network error" };
  }
}
