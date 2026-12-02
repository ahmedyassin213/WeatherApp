import { useEffect, useRef, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import FavoritesList from "./components/FavoritesList.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import {
  geocodeCity,
  fetchCurrentWeather,
  CityNotFoundError,
} from "./api/weatherApi.js";

const DEFAULT_CITY = "Cairo";

export default function App() {
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Used to ignore responses of older requests if a newer one was started
  const requestId = useRef(0);

  // Run a request with shared loading / error handling
  const run = async (getCityAndWeather) => {
    const id = ++requestId.current;
    setLoading(true);
    setError("");
    try {
      const { cityData, current } = await getCityAndWeather();
      if (id !== requestId.current) return;
      setCity(cityData);
      setWeather(current);
    } catch (err) {
      if (id !== requestId.current) return;
      setCity(null);
      setWeather(null);
      setError(
        err instanceof CityNotFoundError
          ? "المدينة مش موجودة، جرب اسم تاني."
          : err.message || "حصلت مشكلة غير متوقعة."
      );
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  };

  // Search by city name: geocoding first, then weather using its result
  const searchByName = (name) =>
    run(async () => {
      const cityData = await geocodeCity(name);
      const current = await fetchCurrentWeather(
        cityData.latitude,
        cityData.longitude
      );
      return { cityData, current };
    });

  // Favorites already have coordinates saved, so only the weather call is needed
  const loadFavorite = (fav) => {
    setQuery(fav.name);
    run(async () => ({
      cityData: fav,
      current: await fetchCurrentWeather(fav.latitude, fav.longitude),
    }));
  };

  const handleSearch = () => {
    const name = query.trim();
    if (!name) return;
    searchByName(name);
  };

  // On first load show Cairo's weather
  useEffect(() => {
    searchByName(DEFAULT_CITY);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-100 to-indigo-100 px-4 py-8 text-slate-900 transition-colors dark:from-slate-900 dark:to-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-md space-y-5">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold">🌍 الطقس</h1>
          <ThemeToggle />
        </header>

        <SearchBar
          value={query}
          onChange={setQuery}
          onSearch={handleSearch}
          disabled={loading}
        />

        {loading && (
          <div className="rounded-3xl bg-white p-8 text-center text-slate-500 shadow-lg dark:bg-slate-800 dark:text-slate-400">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-sky-500 border-t-transparent" />
            Loading...
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-300 bg-red-50 p-4 text-center text-red-700 dark:border-red-500/40 dark:bg-red-500/10 dark:text-red-300"
          >
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && city && weather && (
          <WeatherCard city={city} weather={weather} />
        )}

        <FavoritesList onSelect={loadFavorite} />
      </div>
    </div>
  );
}
