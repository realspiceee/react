import { useMemo, useState } from "react";
import Post from "../components/Post.jsx";
import { usePosts } from "../context/PostsContext.jsx";
import { useUser } from "../context/UserContext.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  const { posts, topics, seedUsers, reposts } = usePosts();
  const { userName } = useUser();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("Все темы");
  const [filter, setFilter] = useState("all");
  const visible = useMemo(
    () =>
      posts.filter((post) => {
        const q = query.toLowerCase().trim();
        const matchesQuery =
          !q ||
          [post.title, post.text, post.author, post.topic].some((v) =>
            (v || "").toLowerCase().includes(q),
          );
        const matchesTopic = topic === "Все темы" || post.topic === topic;
        const matchesFilter =
          filter === "all" ||
          (filter === "mine" && post.authorId === "current-user") ||
          (filter === "reposts" && reposts.includes(post.id));
        return matchesQuery && matchesTopic && matchesFilter;
      }),
    [posts, query, topic, filter, reposts],
  );
  return (
    <div className="feed-layout">
      <section className="feed-column">
        <div className="page-heading">
          <div>
            <div className="eyebrow">ВАШЕ ЦИФРОВОЕ ПРОСТРАНСТВО</div>
            <h1>
              Лента<span className="heading-mark">.</span>
            </h1>
            <p className="page-lead">
              Идеи, мысли и люди, за которыми интересно следить.
            </p>
          </div>
          <Link className="button button-dark create-cta" to="/create">
            ＋ Новая запись
          </Link>
        </div>
        <label className="search-box">
          <span>⌕</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по публикациям, авторам и темам..."
          />
          <kbd>⌘ K</kbd>
        </label>
        <div className="feed-toolbar">
          <div className="topic-scroll">
            {topics.map((item) => (
              <button
                key={item}
                className={`topic-filter ${topic === item ? "selected" : ""}`}
                onClick={() => setTopic(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="feed-tabs">
          <button
            className={filter === "all" ? "selected" : ""}
            onClick={() => setFilter("all")}
          >
            Для вас
          </button>
          <button
            className={filter === "mine" ? "selected" : ""}
            onClick={() => setFilter("mine")}
          >
            Мои публикации
          </button>
          <button
            className={filter === "reposts" ? "selected" : ""}
            onClick={() => setFilter("reposts")}
          >
            Репосты
          </button>
          <span>{visible.length} публикаций</span>
        </div>
        <div className="posts-list">
          {visible.length ? (
            visible.map((post) => <Post key={post.id} post={post} />)
          ) : (
            <div className="empty-state">
              <span>✳</span>
              <h2>Пока ничего не найдено</h2>
              <p>Попробуйте изменить запрос или выбрать другую тему.</p>
              <button
                className="button button-quiet"
                onClick={() => {
                  setQuery("");
                  setTopic("Все темы");
                  setFilter("all");
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>
      <aside className="right-rail">
        <section className="rail-card welcome-card">
          <div className="rail-kicker">ПРИВЕТ, {userName.toUpperCase()}</div>
          <h3>Место для ваших идей.</h3>
          <p>Делитесь мыслями, находите вдохновение и сохраняйте важное.</p>
          <Link to="/create" className="text-link">
            Написать пост ↗
          </Link>
          <span className="welcome-spark">✳</span>
        </section>
        <section className="rail-section">
          <div className="rail-title">
            <h3>Авторы сообщества</h3>
            <span>01 — 05</span>
          </div>
          {seedUsers.slice(0, 4).map((person) => (
            <div className="suggested-user" key={person.id}>
              <img src={person.avatar} alt="" />
              <div>
                <b>{person.name}</b>
                <span>@{person.handle}</span>
              </div>
              <span className="follow-plus">＋</span>
            </div>
          ))}
        </section>
        <section className="rail-section topics-rail">
          <div className="rail-title">
            <h3>Популярные темы</h3>
            <span>↗</span>
          </div>
          {topics.slice(1, 6).map((item, i) => (
            <button key={item} onClick={() => setTopic(item)}>
              <span>0{i + 1}</span>
              {item}
              <b>↗</b>
            </button>
          ))}
        </section>
        <div className="rail-footer">
          SOCIAL. · 2026
          <br />
          Создано для обмена идеями.
        </div>
      </aside>
    </div>
  );
}
