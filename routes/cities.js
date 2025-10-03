import pug from "pug";
import { getPlaces, addPlace, removePlace } from "../model/places.js";

export function getIndex(ctx) {
  ctx.body = pug.renderFile("views/index.pug", { cities: getPlaces() });
}

export function getCities(ctx) {
  ctx.body = pug.renderFile("views/cities.pug", { cities: getPlaces() });
}

export function postCity(ctx) {
  const city = ctx.request.body.city?.trim();
  const lat = ctx.request.body.lat?.trim();
  const lon = ctx.request.body.lon?.trim();

  const createdCity = addPlace({ city, lat, lon });
  ctx.body = pug.renderFile("views/city.pug", { city: createdCity });
}

export function deleteCity(ctx) {
  const id = Number(ctx.params.id);
  removePlace(id);
  ctx.body = pug.renderFile("views/cities.pug", { cities: getPlaces() });
}
