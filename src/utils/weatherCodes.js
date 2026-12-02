// weather_code -> { emoji, label }
export function getWeatherInfo(code) {
  if (code === 0) return { emoji: "☀️", label: "صافي" };
  if (code >= 1 && code <= 3) return { emoji: "⛅", label: "غيوم جزئية" };
  if (code === 45 || code === 48) return { emoji: "🌫️", label: "شبورة" };
  if (code >= 51 && code <= 67) return { emoji: "🌧️", label: "مطر" };
  if (code >= 71 && code <= 77) return { emoji: "❄️", label: "تلج" };
  if (code >= 80 && code <= 82) return { emoji: "🌦️", label: "زخات مطر" };
  if (code >= 95 && code <= 99) return { emoji: "⛈️", label: "عواصف رعدية" };
  return { emoji: "🌡️", label: "غير معروف" };
}
