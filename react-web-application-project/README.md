🌤️ Weather Trends App
This is a weather app built with React + Vite that pulls real-time and forecast data from OpenWeather. It includes a custom instructor validation screen (Quin/Jade), a city search with autocomplete, hourly forecast scroll, and trend analysis.

This project was built as part of Per Scholas coursework and is structured to be readable, simple, and easy to extend.

🔐 Instructor Access
Before anyone can use the app, they have to pass the instructor gate.

Approved names:

Quinn

Jade

Anything else → error message.
Once validated, the full app loads.

🔎 City Search
The search bar uses OpenWeather’s geocoding API to fetch city suggestions as you type.

Features:

Supports multi‑word cities (New York, Los Angeles, etc.)

Clicking a suggestion loads weather

Enter key selects the first suggestion

Autocomplete list updates live

🌡️ Weather Data
The app uses two free OpenWeather endpoints:

/weather → current conditions

/forecast → 5‑day / 3‑hour forecast

These are combined into a single object so the rest of the app can use:

js
current
forecast.list
📈 Trend Summary
The trend component analyzes the forecast list and gives a quick breakdown of:

Temperature direction (up/down)

Weather pattern changes

Short-term shifts

This is handled by calculateTrends.js.

🕒 Hourly Scroll
A horizontal scroll showing:

Hour-by-hour temperature

Weather description

AM/PM formatting

Sunset-aware dark mode toggle

📝 Opinion Form
A simple form at the bottom of the page where users can leave feedback or comments.

🧩 File Structure
Code
src/
  components/
    InstructorGate.jsx
    SearchBar.jsx
    TrendSummary.jsx
    HourlyScroll.jsx
    OpinionForm.jsx
  pages/
    Home.jsx
  utils/
    fetchWeather.js
    calculateTrends.js
  App.jsx
  main.jsx
🚀 Getting Started
Install dependencies
Code
npm install
Run dev server
Code
npm run dev
🔑 API Key
Replace the placeholder key inside:

Home.jsx

fetchWeather.js

with your OpenWeather API key.