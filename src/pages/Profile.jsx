import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProfileCard from "../components/ProfileCard.jsx";
import Post from "../components/Post.jsx";
import { usePosts } from "../context/PostsContext.jsx";
import { useUser } from "../context/UserContext.jsx";

export default function Profile() {
  const { posts, reposts } = usePosts();
  const { id } = useUser();
  const [tab, setTab] = useState("posts");
  const ownPosts = useMemo(
    () => posts.filter((p) => p.authorId === id),
    [posts, id],
  );
  const shared = useMemo(
    () => posts.filter((p) => reposts.includes(p.id)),
    [posts, reposts],
  );
  const list = tab === "posts" ? ownPosts : shared;
  return (
    <div className="profile-page">
      <div className="page-heading compact">
        <div>
          <div className="eyebrow">ВАШЕ ПРОСТРАНСТВО</div>
          <h1>
            Профиль<span className="heading-mark">.</span>
          </h1>
        </div>
        <Link to="/settings" className="button button-outline">
          Редактировать профиль ↗
        </Link>
      </div>
      <ProfileCard postCount={ownPosts.length} repostCount={shared.length} />
      <div className="profile-tabs">
        <button
          className={tab === "posts" ? "selected" : ""}
          onClick={() => setTab("posts")}
        >
          Публикации <span>{ownPosts.length}</span>
        </button>
        <button
          className={tab === "reposts" ? "selected" : ""}
          onClick={() => setTab("reposts")}
        >
          Репосты <span>{shared.length}</span>
        </button>
      </div>
      <div className="posts-list">
        {list.length ? (
          list.map((post) => <Post key={post.id} post={post} />)
        ) : (
          <div className="empty-state">
            <span>✳</span>
            <h2>
              {tab === "posts"
                ? "Здесь появятся ваши публикации"
                : "Пока нет репостов"}
            </h2>
            <p>Поделитесь первой идеей с сообществом.</p>
            <Link className="button button-dark" to="/create">
              Создать публикацию
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
