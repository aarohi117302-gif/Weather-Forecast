
const API_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather(latitude, longitude) {

  const response = await fetch(
    `${API_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`
  );

  if (!response.ok) {
    throw new Error("Weather data not available");
  }

  const data = await response.json();

  return data.current;
}
