"use client";

import { useState } from "react";
import { WeatherData } from "../types/Weather";

export default function Home() {
  const [city, setCity] = useState("New York");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "e4fccd3e2c4d221aa72b6c5735395774";

  const getWeather = async () => {
    setLoading(true);
    setError("");

    try {
      // 1. First, quickly check the location to see what country it is
      const geoRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`,
      );
      if (!geoRes.ok) throw new Error("City not found or API error");
      const geoData = await geoRes.json();

      // 2. Determine units based on country
      // If it's the US, use imperial (Fahrenheit). Otherwise, use metric (Celsius).
      const countryCode = geoData.sys.country;
      const units = countryCode === "US" ? "imperial" : "metric";
      const tempSymbol = countryCode === "US" ? "°F" : "°C";

      // 3. Fetch the current weather with the correct units
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`,
      );
      const currentData = await currentRes.json();

      // 4. Fetch the forecast with the correct units
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${units}`,
      );
      const forecastData = await forecastRes.json();

      // 5. Save it to state
      setWeather({
        location: {
          name: currentData.name,
          country: currentData.sys.country,
          lat: currentData.coord.lat,
          lon: currentData.coord.lon,
        },
        current: currentData,
        forecast: forecastData,
        tempSymbol: tempSymbol,
      });
    } catch (err: any) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 mt-12">My Weather App</h1>
        <p className="text-blue-100 mb-8">Weather App Generator</p>

        {/* Search Bar */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 p-4 rounded-lg text-black bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-300"
            placeholder="Enter city name..."
          />
          <button
            onClick={getWeather}
            className="bg-cyan-500 text-white font-bold px-6 py-4 rounded-lg shadow-md hover:bg-blue-50 transition-colors"
          >
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {error && (
          <div className="bg-cyan-700 text-white p-4 rounded-lg mb-6 shadow-lg">
            {error}
          </div>
        )}

        {weather && (
          <div className="space-y-8">
            {/* Current Weather Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
              <h2 className="text-3xl font-bold mb-4">
                {weather.location.name}, {weather.location.country}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-lg">
                <div>
                  <p className="text-cyan-200 text-sm">Temperature</p>
                  <p className="font-bold text-2xl">
                    {weather.current.main.temp}
                    {weather.tempSymbol}
                  </p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Feels Like</p>
                  <p className="font-bold text-2xl">
                    {weather.current.main.feels_like}
                    {weather.tempSymbol}
                  </p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Humidity</p>
                  <p className="font-bold text-2xl">
                    {weather.current.main.humidity}%
                  </p>
                </div>
                <div>
                  <p className="text-cyan-200 text-sm">Condition</p>
                  <p className="font-bold text-2xl capitalize">
                    {weather.current.weather[0].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Forecast Section */}
            <div>
              <h3 className="text-2xl font-bold mb-4">5-Day Forecast</h3>
              <div className="flex gap-4 overflow-x-auto pb-4">
                {weather.forecast.list
                  .filter((item: any) => item.dt_txt.includes("12:00:00"))
                  .map((item: any, index: number) => (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-md rounded-xl p-4 min-w-36 shadow-lg border border-white/20 flex flex-col items-center text-center"
                    >
                      <p className="font-bold text-cyan-100">
                        {new Date(item.dt * 1000).toLocaleTimeString([], {
                          weekday: "short",
                          hour: "2-digit",
                        })}
                      </p>
                      <p className="text-3xl font-bold my-2">
                        {Math.round(item.main.temp)}
                        {weather.tempSymbol}
                      </p>
                      <p className="text-xs capitalize text-cyan-200">
                        {item.weather[0].description}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
