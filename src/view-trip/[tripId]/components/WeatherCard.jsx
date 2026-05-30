import React, { useEffect, useState } from "react";

function WeatherCard({ location }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (location) {
      getWeather();
    }
  }, [location]);

  const getWeather = async () => {
    try {
      const apiKey = "YOUR_OPENWEATHER_API_KEY";

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();
      setWeather(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!weather || weather.cod !== 200) return null;

  return (
    <div className="bg-white/10 border border-white/20 rounded-2xl p-5 mt-8 backdrop-blur-lg text-white shadow-lg">
      <h2 className="text-2xl font-bold mb-4">
        Current Weather 🌦️
      </h2>

      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold">
            {weather.name}
          </h3>

          <p className="text-gray-300 capitalize">
            {weather.weather[0].description}
          </p>
        </div>

        <div className="text-right">
          <h2 className="text-4xl font-bold">
            {Math.round(weather.main.temp)}°C
          </h2>

          <p className="text-gray-300">
            Humidity: {weather.main.humidity}%
          </p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;