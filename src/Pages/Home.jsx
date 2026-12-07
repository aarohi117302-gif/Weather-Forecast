
import { useEffect, useState } from "react";
import { getWeather } from "../Api/WeatherApi";

function Home({ unit, setUnit }) {

  // Available cities
  const cities = [
    { name: "Kathmandu", lat: 27.7172, lon: 85.3240 },
    { name: "London", lat: 51.5072, lon: -0.1276 },
    { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
    { name: "New York", lat: 40.7128, lon: -74.0060 },
    { name: "Sydney", lat: -33.8688, lon: 151.2093 }
  ];

  const [city, setCity] = useState(cities[0]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather whenever city changes
  useEffect(() => {

    let active = true;

    async function fetchWeather() {

      try {
        setLoading(true);
        setError("");

        const data = await getWeather(city.lat, city.lon);

        if (active) {
          setWeather(data);
        }

      } catch (err) {

        if (active) {
          setError("Unable to load weather data.");
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    }

    fetchWeather();

    return () => {
      active = false;
    };

  }, [city]);

  // Convert temperature
  const temperature = weather
    ? unit === "C"
      ? weather.temperature_2m
      : (weather.temperature_2m * 9) / 5 + 32
    : 0;

  // Weather conditions
  const conditions = {
    0: "Clear Sky ☀️",
    1: "Mainly Clear 🌤️",
    2: "Partly Cloudy ⛅",
    3: "Cloudy ☁️",
    45: "Foggy 🌫️",
    48: "Foggy 🌫️",
    51: "Light Drizzle 🌦️",
    53: "Drizzle 🌧️",
    55: "Heavy Drizzle 🌧️",
    61: "Light Rain 🌧️",
    63: "Moderate Rain 🌧️",
    65: "Heavy Rain 🌧️",
    71: "Light Snow 🌨️",
    73: "Snow 🌨️",
    75: "Heavy Snow ❄️",
    80: "Rain Showers 🌦️",
    81: "Rain Showers 🌧️",
    82: "Heavy Rain ⛈️",
    95: "Thunderstorm ⛈️"
  };

  return (

    <div className="home">

      <h1>Weather Forecast</h1>

      <p>Check the live weather around the world.</p>

      {/* City selection */}

      <div className="controls">

        <label htmlFor="city">Select City:</label>

        <select
          id="city"
          value={city.name}
          onChange={(e) => {

            const selectedCity = cities.find(
              (c) => c.name === e.target.value
            );

            setCity(selectedCity);

          }}
        >

          {cities.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}

        </select>

        {/* Temperature unit button */}

        <button
          onClick={() => setUnit(unit === "C" ? "F" : "C")}
        >
          Switch to °{unit === "C" ? "F" : "C"}
        </button>

      </div>

      {/* Loading */}

      {loading && <h2>Loading weather...</h2>}

      {/* Error */}

      {error && <p className="error">{error}</p>}

      {/* Weather information */}

      {weather && !loading && !error && (

        <div className="weather-card">

          <h2>{city.name}</h2>

          <div className="weather-icon">
            🌤️
          </div>

          <h1>
            {Math.round(temperature)}°{unit}
          </h1>

          <h3>
            {conditions[weather.weather_code] ||
              "Weather Conditions"}
          </h3>

          <div className="weather-details">

            <div>
              <h3>💧 Humidity</h3>
              <p>{weather.relative_humidity_2m}%</p>
            </div>

            <div>
              <h3>🌡️ Temperature</h3>
              <p>{Math.round(temperature)}°{unit}</p>
            </div>

          </div>

          <p className="time">
            Updated: {weather.time.replace("T", " ")}
          </p>

        </div>

      )}

    </div>

  );
}

export default Home;
