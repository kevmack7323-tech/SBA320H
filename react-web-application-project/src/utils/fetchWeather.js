export async function fetchWeather(city, apiKey){
    try{
        const currentRes = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=${apiKey}`
        );

        const forecastRes = await fetch(
             `https://api.openweathermap.org/data/2.5/forecast?q=${city}&APPID=${apiKey}`
        );

        if(!currentRes.ok || !forecastRes.ok){
            throw new Error("Location not found");
        }

        const current = await currentRes.json();
        const forecast = await forecastRes.json();

        return{ current, forecast };
    }catch(error){
        console.log(error)
    }};
