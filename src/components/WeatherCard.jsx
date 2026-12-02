import { getWeatherInfo } from "../utils/weatherCodes.js";
import { useFavoritesStore } from "../store/favoritesStore.js";

export default function WeatherCard({ city, weather }) {
  const favorites = useFavoritesStore((s) => s.favorites);
  const addFavorite = useFavoritesStore((s) => s.addFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  const isFavorite = favorites.some((f) => f.id === city.id);
  const { emoji, label } = getWeatherInfo(weather.weather_code);

  const toggleFavorite = () => {
    if (isFavorite) removeFavorite(city.id);
    else addFavorite(city);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {city.name}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">{city.country}</p>
        </div>
        <button
          onClick={toggleFavorite}
          title={isFavorite ? "شيل من المفضلة" : "ضيف للمفضلة"}
          className={`rounded-full border px-3 py-2 text-xl transition ${
            isFavorite
              ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-400/10"
              : "border-slate-300 opacity-60 hover:opacity-100 dark:border-slate-600"
          }`}
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      <div className="my-6 text-center">
        <div className="text-7xl">{emoji}</div>
        <p className="mt-2 text-slate-500 dark:text-slate-400">{label}</p>
        <p className="mt-2 text-5xl font-extrabold text-slate-900 dark:text-white">
          {Math.round(weather.temperature_2m)}°C
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-700/60">
          <p className="text-sm text-slate-500 dark:text-slate-400">💧 الرطوبة</p>
          <p className="text-xl font-semibold text-slate-900 dark:text-white">
            {weather.relative_humidity_2m}%
          </p>
        </div>
        <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-700/60">
          <p className="text-sm text-slate-500 dark:text-slate-400">💨 الرياح</p>
          <p className="text-xl font-semibold text-slate-900 dark:text-white" dir="ltr">
            {weather.wind_speed_10m} km/h
          </p>
        </div>
      </div>
    </div>
  );
}
