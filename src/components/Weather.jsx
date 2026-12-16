import { useState } from "react";
export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function getWeather(e) {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const geo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru`,
      );
      if (!geo.ok) throw new Error("Сервис поиска города временно недоступен.");
      const place = (await geo.json()).results?.[0];
      if (!place) throw new Error("Город не найден. Проверьте название.");
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`,
      );
      if (!res.ok) throw new Error("Не удалось получить прогноз.");
      const data = await res.json();
      setWeather({
        city: place.name,
        temp: data.current.temperature_2m,
        humidity: data.current.relative_humidity_2m,
        wind: data.current.wind_speed_10m,
      });
    } catch (err) {
      setError(err.message || "Ошибка загрузки погоды.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className="service-page">
      <div className="eyebrow">МАЛЕНЬКИЕ ПОЛЕЗНЫЕ ИНСТРУМЕНТЫ</div>
      <h1>
        Погода <span className="heading-mark">☼</span>
      </h1>
      <p className="page-lead">
        Узнайте, что происходит за окном — в любом городе.
      </p>
      <div className="service-card">
        <form className="service-form" onSubmit={getWeather}>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Например, Москва"
            aria-label="Город"
          />
          <button className="button button-dark" disabled={loading}>
            {loading ? "Загружаем..." : "Узнать погоду ↗"}
          </button>
        </form>
        {error && <p className="form-error">{error}</p>}
        {weather && (
          <div className="weather-result">
            <div>
              <span className="eyebrow">СЕЙЧАС В ГОРОДЕ</span>
              <h2>{weather.city}</h2>
              <strong>{weather.temp}°</strong>
            </div>
            <div className="weather-facts">
              <span>
                Влажность <b>{weather.humidity}%</b>
              </span>
              <span>
                Ветер <b>{weather.wind} км/ч</b>
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
