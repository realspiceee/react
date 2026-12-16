import { useUser } from "../context/UserContext.jsx";
export default function ProfileCard({ postCount = 0, repostCount = 0 }) {
  const { userName, handle, bio, avatar } = useUser();
  return (
    <section className="profile-hero">
      <div className="profile-cover">
        <span>MAKE SPACE FOR IDEAS.</span>
        <div className="cover-orbit orbit-one" />
        <div className="cover-orbit orbit-two" />
      </div>
      <div className="profile-hero-body">
        <div className="avatar profile-avatar">
          {avatar ? (
            <img src={avatar} alt="" />
          ) : (
            userName.slice(0, 1).toUpperCase()
          )}
        </div>
        <div className="profile-heading">
          <div>
            <h1>{userName}</h1>
            <p>@{handle || "your.handle"}</p>
          </div>
          <span className="profile-note">
            Здесь начинается ваше пространство.
          </span>
        </div>
        <p className="profile-bio">{bio}</p>
        <div className="profile-stats">
          <span>
            <b>{postCount}</b> публикаций
          </span>
          <span>
            <b>{repostCount}</b> репостов
          </span>
        </div>
      </div>
    </section>
  );
}
