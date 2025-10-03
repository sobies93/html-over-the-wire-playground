import Koa from "koa";
import Router from "@koa/router";
import bodyParser from "koa-bodyparser";
import { getIndex, getCities, postCity, deleteCity } from "./routes/cities.js";
import { getWeather } from "./routes/weather.js";

const app = new Koa();
const router = new Router();

app.use(bodyParser());

router.get('/', async (ctx) => {
  getIndex(ctx);
});

router.get('/cities', async (ctx) => {
  getCities(ctx);
});

router.post('/cities', async (ctx) => {
  postCity(ctx);
});

router.delete('/cities/:id', async (ctx) => {
  deleteCity(ctx);
});

router.get('/weather/:id', async (ctx) => {
  await getWeather(ctx);
});

app.use(router.routes()).use(router.allowedMethods());

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
