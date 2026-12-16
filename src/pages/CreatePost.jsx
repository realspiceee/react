import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

const topics = [
  "Все темы",
  "Программирование",
  "Технологии",
  "Образование",
  "Творчество",
  "Дизайн",
  "Личный блог",
  "Обсуждения",
];

export default function CreatePost() {
  const navigate = useNavigate();
  const { createPost } = usePosts();
  const { userName, avatar } = useUser();

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [topic, setTopic] = useState("Программирование");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();

    if (!title.trim() || !text.trim()) {
      setError("Заполните заголовок и текст публикации.");
      return;
    }

    createPost({ title, text, topic });
    navigate("/");
  }

  return (
    <section className="create-page">
      <div className="eyebrow">ВАШ ГОЛОС ИМЕЕТ ЗНАЧЕНИЕ</div>

      <h1>
        Новая публикация<span className="heading-mark">.</span>
      </h1>

      <p className="page-lead">
        Не стремитесь к идеальному тексту. Начните с мысли.
      </p>

      <form className="create-card" onSubmit={submit}>
        <div className="composer-author">
          <div className="avatar">
            {avatar ? <img src={avatar} alt="" /> : userName.slice(0, 1)}
          </div>

          <div>
            <b>{userName}</b>
            <span>Публикация для сообщества</span>
          </div>
        </div>

        <label className="field-label">
          Тема публикации
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.slice(1).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="field-label">
          Заголовок
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
            placeholder="О чём вы хотите рассказать?"
          />
        </label>

        <label className="field-label">
          Текст публикации
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            placeholder="Поделитесь своей идеей, опытом или вопросом..."
            rows={8}
          />
        </label>

        <div className="composer-bottom">
          <span>{text.length} символов</span>

          <button className="button button-dark" type="submit">
            Опубликовать ↗
          </button>
        </div>

        {error && <p className="form-error">{error}</p>}
      </form>
    </section>
  );
}
