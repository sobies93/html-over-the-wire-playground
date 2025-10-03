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
    const newCity = { city, lat: parseFloat(lat), lon: parseFloat(lon) };
    places.push({ id: places.length + 1, ...newCity });
    return newCity;
  }
}

export function removePlace(id) {
  places = places.filter((p) => p.id !== id);
}
