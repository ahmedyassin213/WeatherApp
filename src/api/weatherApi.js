const GEO_URL = import.meta.env.VITE_GEO_URL;
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL;

export class CityNotFoundError extends Error {
  constructor() {
    super("المدينة مش موجودة");
    this.name = "CityNotFoundError";
  }
}

// Step 1: city name -> coordinates
export async function geocodeCity(name) {
  const res = await fetch(
    `${GEO_URL}/search?name=${encodeURIComponent(name)}&count=1`
  );
  if (!res.ok) throw new Error("حصلت مشكلة في الاتصال بخدمة البحث");
  const data = await res.json();
  if (!data.results || data.results.length === 0) throw new CityNotFoundError();

  const { id, name: cityName, country, latitude, longitude } = data.results[0];
  return { id, name: cityName, country, latitude, longitude };
}

// Step 2: coordinates -> current weather
export async function fetchCurrentWeather(latitude, longitude) {
  const res = await fetch(
    `${WEATHER_URL}/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  );
  if (!res.ok) throw new Error("حصلت مشكلة في جلب بيانات الطقس");
  const data = await res.json();
  return data.current;
}
