let places = [
  { id: 1, city: "Warsaw", lat: 52.2297, lon: 21.0122 }
];

export function getPlaces() {
  return places;
}

export function getPlace(id) {
  return places.find((p) => p.id === id);
}

export function addPlace({city, lat, lon}) {
  if (city && lat && lon && !places.some(p => p.city === city)) {
    const newCity = {id: places.length + 1, city, lat: parseFloat(lat), lon: parseFloat(lon) };
    places.push(newCity);
    return newCity;
  }
}

export function removePlace(id) {
  places = places.filter((p) => p.id !== id);
}

export function updatePlace(id, { city, lat, lon }) {
  const place = places.find((p) => p.id === id);
  if (place) {
    if (city) place.city = city;
    if (lat) place.lat = parseFloat(lat);
    if (lon) place.lon = parseFloat(lon);
    return place;
  }
}
