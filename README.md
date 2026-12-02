# تطبيق الطقس

Vite + React + Tailwind (v4) + Zustand + Context API

## التشغيل

```bash
npm install
npm run dev
```

## هيكل المشروع

- `.env` — روابط الـ API (`VITE_GEO_URL`, `VITE_WEATHER_URL`)
- `src/api/weatherApi.js` — fetch الإحداثيات ثم الطقس (طلبين ورا بعض)
- `src/store/favoritesStore.js` — المفضلة في Zustand (محفوظة في localStorage)
- `src/context/ThemeContext.jsx` — Dark / Light mode بـ Context API
- `src/utils/weatherCodes.js` — جدول الإيموجي حسب `weather_code`
- `src/components/` — SearchBar, WeatherCard, FavoritesList, ThemeToggle
