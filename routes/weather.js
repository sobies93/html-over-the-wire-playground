import pug from "pug";
import fetch from "node-fetch";

export async function getWeather(ctx, city) {
  try {
    // Open-Meteo API: https://open-meteo.com/en/docs
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;
    const response = await fetch(url);
    const data = await response.json();
    const temperature = data.current_weather?.temperature ?? "N/A";
    ctx.body = pug.renderFile("views/weather.pug", {
      city: city.city,
      lat: city.lat,
      lon: city.lon,
      temperature,
    });
  } catch (error) {
    ctx.body = pug.renderFile("views/weather.pug", {
      error: error.message,
      lat: city.lat,
      lon: city.lon,
      city: city.city,
      temperature: "N/A",
    });
  }
}
