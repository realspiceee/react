import { useState } from "react";
import { usePosts } from "../context/PostsContext.jsx";
import { useUser } from "../context/UserContext.jsx";
import Actions from "./Actions.jsx";

export default function Post({ post }) {
  const { updatePost, deletePost } = usePosts();
  const { id: currentUserId } = useUser();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [text, setText] = useState(post.text);
  const own = post.authorId === currentUserId;
  const initials = (post.author || "S").slice(0, 1).toUpperCase();
  const save = (e) => {
    e.preventDefault();
    if (!title.trim() || !text.trim()) return;
    updatePost(post.id, { title: title.trim(), text: text.trim() });
    setEditing(false);
  };
  return (
    <article className={`post-card accent-${post.accent || "lime"}`}>
      <div className="post-topline">
        <span className="topic-pill">{post.topic || "Личный блог"}</span>
        <div className="post-top-actions">
          {own && <span className="own-label">ВАША ПУБЛИКАЦИЯ</span>}
          <button
            className="more-button"
            aria-label="Действия с публикацией"
            onClick={() => own && setEditing((v) => !v)}
          >
            ···
          </button>
        </div>
      </div>
      <div className="post-author-row">
        <div className="avatar">
          {post.avatar ? <img src={post.avatar} alt="" /> : initials}
        </div>
        <div className="author-meta">
          <b>{post.author}</b>
          <span>
            @{post.handle || "community"} <i>·</i> {post.date || "Недавно"}
          </span>
        </div>
        <span className="post-status">●</span>
      </div>
      {editing ? (
        <form className="edit-post-form" onSubmit={save}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Заголовок"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Текст публикации"
          />
          <div>
            <button className="button button-dark" type="submit">
              Сохранить
            </button>
            <button
              className="button button-quiet"
              type="button"
              onClick={() => setEditing(false)}
            >
              Отмена
            </button>
            <button
              className="button button-danger"
              type="button"
              onClick={() => {
                if (window.confirm("Удалить эту публикацию?"))
                  deletePost(post.id);
              }}
            >
              Удалить
            </button>
          </div>
        </form>
      ) : (
        <div className="post-content">
          <h2>{post.title}</h2>
          <p>{post.text}</p>
        </div>
      )}
      {!editing && <Actions post={post} />}
      {post.updatedAt && <span className="edited-note">изменено</span>}
    </article>
  );
}
