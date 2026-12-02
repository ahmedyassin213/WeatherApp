import { useFavoritesStore } from "../store/favoritesStore.js";

export default function FavoritesList({ onSelect }) {
  const favorites = useFavoritesStore((s) => s.favorites);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
        ⭐ المدن المفضلة
      </h3>

      {favorites.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          لسه مفيش مدن مفضلة. دوس على ⭐ في كارت الطقس عشان تضيف مدينة.
        </p>
      ) : (
        <ul className="space-y-2">
          {favorites.map((city) => (
            <li
              key={city.id}
              className="flex items-center gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-700/60"
            >
              <button
                onClick={() => onSelect(city)}
                className="flex-1 rounded-lg px-3 py-2 text-start text-slate-800 transition hover:bg-slate-200 dark:text-slate-100 dark:hover:bg-slate-600"
              >
                {city.name}
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {" "}
                  — {city.country}
                </span>
              </button>
              <button
                onClick={() => removeFavorite(city.id)}
                title="امسح من المفضلة"
                className="rounded-lg px-3 py-2 text-red-500 transition hover:bg-red-100 dark:hover:bg-red-500/20"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
