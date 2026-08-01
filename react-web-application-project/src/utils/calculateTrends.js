export default function calculateTrends(forecastList){
    if(!forecastList || forecastList.length === 0){
        return null;
    }

    const first = forecastList[0];
    const last = forecastList[forecastList.length - 1];

     let tempTrend = '';
    if (last.main.temp > first.main.temp){
        tempTrend = "warning";
    } else if (last.main.temp < first.main.temp) {
        tempTrend = "cooling";
    } else {
        tempTrend = "stable";
    }

    let humidityTrend = "";
    if (last.main.humidity > first.main.humidity){
        humidityTend = "rising";
    } else if (last.main.humidity < first.main.humidity){
        humidityTrend = "falling";
    } else {
        humidityTrend = "stable";
    }

    let windTrend = "";
    if (last.wind.speed > first.wind.speed){
        windTrend = "increasing";
    } else if (last.wind.speed < first.main.temp){
        windTrend = "decreasing";
    } else {
        eindTrend = "stable"
    }

    return {
        tempTrend,
        humidityTrend,
        windTrend
    };

}