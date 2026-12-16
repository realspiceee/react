import { Link } from "react-router-dom";
import Post from "../components/Post.jsx";
import { usePosts } from "../context/PostsContext.jsx";
export default function Bookmarks() {
  const { posts, getAction } = usePosts();
  const saved = posts.filter((post) => getAction(post.id).bookmarked);
  return (
    <section className="narrow-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">СОХРАНЁННОЕ</div>
          <h1>
            Закладки<span className="heading-mark">.</span>
          </h1>
          <p className="page-lead">Публикации, к которым хочется вернуться.</p>
        </div>
      </div>
      <div className="posts-list">
        {saved.length ? (
          saved.map((post) => <Post key={post.id} post={post} />)
        ) : (
          <div className="empty-state">
            <span>◇</span>
            <h2>Пока здесь пусто</h2>
            <p>
              Нажмите на значок закладки в любой публикации, чтобы сохранить её.
            </p>
            <Link to="/" className="button button-dark">
              Перейти в ленту
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
