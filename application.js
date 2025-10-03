import Koa from "koa";
import Router from "@koa/router";
import pug from "pug";
import fetch from "node-fetch";

const app = new Koa();
const router = new Router();

router.get('/', async (ctx) => {
  ctx.body = pug.renderFile("views/index.pug");
});

router.get('/weather', async (ctx) => {
  const city = "Warsaw"; // Warsaw, Poland
  try {
    // Open-Meteo API: https://open-meteo.com/en/docs
    const lat = 52.2297;
    const lon = 21.0122;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const response = await fetch(url);
    const data = await response.json();
    const temperature = data.current_weather?.temperature ?? "N/A";
    const condition = data.current_weather?.weathercode ?? "N/A";
    ctx.body = pug.renderFile("views/weather.pug", {
      city,
      temperature,
      condition
    });
  } catch (error) {
    ctx.body = pug.renderFile("views/weather.pug", {
      error: error.message,
      city: city,
      temperature: "N/A",
      condition: "N/A"
    });
  }
});

app.use(router.routes()).use(router.allowedMethods());

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
