import { useState } from "react";
import { usePosts } from "../context/PostsContext.jsx";
import { useUser } from "../context/UserContext.jsx";

function formatTime(value) {
  if (!value) return "только что";
  const diff = Math.max(
    0,
    Math.floor((Date.now() - new Date(value).getTime()) / 60000),
  );
  if (diff < 1) return "только что";
  if (diff < 60) return `${diff} мин. назад`;
  if (diff < 1440) return `${Math.floor(diff / 60)} ч. назад`;
  return new Date(value).toLocaleDateString("ru-RU");
}
export default function Actions({ post }) {
  const { getAction, toggleAction, toggleRepost, addComment, deleteComment } =
    usePosts();
  const { id: currentUserId } = useUser();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const action = getAction(post.id);
  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    addComment(post.id, draft);
    setDraft("");
    setOpen(true);
  };
  return (
    <div className="post-interactions">
      <div className="actions">
        <button
          className={action.liked ? "action active like" : "action"}
          onClick={() => toggleAction(post.id, "liked")}
          aria-pressed={action.liked}
        >
          <span>♡</span>
          <small>{action.liked ? 1 : 0}</small>
          <em>Нравится</em>
        </button>
        <button
          className={action.reposted ? "action active repost" : "action"}
          onClick={() => toggleRepost(post.id)}
          aria-pressed={action.reposted}
        >
          <span>⟳</span>
          <small>{action.reposted ? 1 : 0}</small>
          <em>Репост</em>
        </button>
        <button
          className={open ? "action active" : "action"}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <span>▢</span>
          <small>{action.comments.length}</small>
          <em>Ответить</em>
        </button>
        <button
          className={`action bookmark-action ${action.bookmarked ? "active" : ""}`}
          onClick={() => toggleAction(post.id, "bookmarked")}
          aria-pressed={action.bookmarked}
          aria-label="Сохранить в закладки"
        >
          <span>{action.bookmarked ? "◆" : "◇"}</span>
          <em>{action.bookmarked ? "Сохранено" : "Сохранить"}</em>
        </button>
      </div>
      {open && (
        <div className="comments-panel">
          {action.comments.length > 0 && (
            <div className="comments-list">
              {action.comments.map((comment) => (
                <div className="comment" key={comment.id}>
                  <div className="avatar tiny">
                    {comment.avatar ? (
                      <img src={comment.avatar} alt="" />
                    ) : (
                      comment.author.slice(0, 1)
                    )}
                  </div>
                  <div className="comment-body">
                    <div className="comment-meta">
                      <b>{comment.author}</b>
                      <span>{formatTime(comment.createdAt)}</span>
                    </div>
                    <p>{comment.text}</p>
                  </div>
                  {comment.authorId === currentUserId && (
                    <button
                      className="comment-delete"
                      onClick={() => deleteComment(post.id, comment.id)}
                      title="Удалить комментарий"
                      aria-label="Удалить комментарий"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
          <form className="comment-form" onSubmit={submit}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Напишите комментарий..."
              aria-label="Комментарий"
            />
            <button type="submit" disabled={!draft.trim()}>
              Отправить
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
