export default function About() {
  return (
    <section className="about-page">
      <div className="eyebrow">НЕБОЛЬШОЕ ЗНАКОМСТВО</div>
      <h1>
        Пространство,
        <br />
        где встречаются идеи<span className="heading-mark">.</span>
      </h1>
      <p className="about-lead">
        SOCIAL. — учебный проект социальной сети, созданный как пространство для
        публикаций, обсуждений и обмена вдохновением.
      </p>
      <div className="about-grid">
        <article>
          <span>01</span>
          <h2>Делиться</h2>
          <p>Публикуйте мысли, наблюдения, вопросы и личные открытия.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Откликаться</h2>
          <p>
            Ставьте реакции, оставляйте комментарии и делитесь публикациями.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>Сохранять</h2>
          <p>
            Добавляйте интересные записи в закладки, чтобы вернуться к ним
            позже.
          </p>
        </article>
      </div>
      <p className="about-footnote">
        Данные приложения сохраняются в localStorage вашего браузера. Это
        демонстрационная клиентская версия без серверной авторизации.
      </p>
    </section>
  );
}
