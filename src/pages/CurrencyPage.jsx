import { useEffect, useState } from "react";
export default function CurrencyPage() {
  const [items, setItems] = useState([]);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let alive = true;
    fetch("https://www.cbr-xml-daily.ru/daily_json.js")
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((data) => {
        if (!alive) return;
        setDate(data.Date);
        setItems(
          ["USD", "EUR", "GBP", "CNY"].map((code) => {
            const v = data.Valute[code];
            return {
              code,
              name: v.Name,
              value: v.Value / v.Nominal,
              previous: v.Previous / v.Nominal,
            };
          }),
        );
      })
      .catch(() =>
        setError(
          "Не удалось загрузить данные. Проверьте подключение к интернету.",
        ),
      )
      .finally(() => setLoading(false));
    return () => {
      alive = false;
    };
  }, []);
  return (
    <section className="service-page">
      <div className="eyebrow">МАЛЕНЬКИЕ ПОЛЕЗНЫЕ ИНСТРУМЕНТЫ</div>
      <h1>
        Курсы валют<span className="heading-mark">.</span>
      </h1>
      <p className="page-lead">
        Актуальные значения по данным Центрального банка РФ.
      </p>
      <div className="service-card">
        <div className="currency-heading">
          <b>Валюты</b>
          <span>
            {date
              ? `Обновлено ${new Date(date).toLocaleDateString("ru-RU")}`
              : "Ежедневные значения"}
          </span>
        </div>
        {loading && <p>Загружаем курсы...</p>}
        {error && <p className="form-error">{error}</p>}
        {!loading &&
          !error &&
          items.map((item) => {
            const diff = item.value - item.previous;
            return (
              <div className="currency-row" key={item.code}>
                <div>
                  <b>{item.code}</b>
                  <span>{item.name}</span>
                </div>
                <div className="currency-value">
                  <strong>{item.value.toFixed(2)} ₽</strong>
                  <small className={diff > 0 ? "up" : diff < 0 ? "down" : ""}>
                    {diff > 0 ? "+" : ""}
                    {diff.toFixed(4)} ₽
                  </small>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
}
