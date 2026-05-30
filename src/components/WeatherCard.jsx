"use client";

import React, { useEffect, useState } from "react";
import { CloudSun, Droplets, Wind } from "lucide-react";

function WeatherCard({ location }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (location) {
      getWeather();
    }
  }, [location]);

  const getWeather = async () => {
    try {
      // 🔥 FREE WEATHER API
      const res = await fetch(
        `https://wttr.in/${location}?format=j1`
      );

      const data = await res.json();

      setWeather({
        temp: data.current_condition[0].temp_C,
        condition: data.current_condition[0].weatherDesc[0].value,
        humidity: data.current_condition[0].humidity,
        wind: data.current_condition[0].windspeedKmph,
      });
    } catch (error) {
      console.log(error);
    }
  };

  if (!weather) return null;

  return (
    <div className="mt-10">
      <h2 className="font-bold text-2xl text-white mb-4">
        Weather Forecast 🌤️
      </h2>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 rounded-3xl shadow-xl text-white">

        {/* TOP */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">
              {weather.temp}°C
            </h2>

            <p className="text-lg mt-1">
              {weather.condition}
            </p>

            <p className="text-sm opacity-80 mt-1">
              {location}
            </p>
          </div>

          <CloudSun size={70} />
        </div>

        {/* BOTTOM */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-8">

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Droplets />
              <h2 className="font-semibold">Humidity</h2>
            </div>

            <p className="mt-2 text-xl font-bold">
              {weather.humidity}%
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-2">
              <Wind />
              <h2 className="font-semibold">Wind</h2>
            </div>

            <p className="mt-2 text-xl font-bold">
              {weather.wind} km/h
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
            <div className="flex items-center gap-2">
              <CloudSun />
              <h2 className="font-semibold">Condition</h2>
            </div>

            <p className="mt-2 text-lg font-bold">
              {weather.condition}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default WeatherCard;