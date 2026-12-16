import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { useUser } from "../context/UserContext.jsx";

const mainLinks = [
  { to: "/", icon: "⌂", label: "Лента", end: true },
  { to: "/bookmarks", icon: "◇", label: "Закладки" },
  { to: "/create", icon: "＋", label: "Создать" },
  { to: "/profile", icon: "◎", label: "Мой профиль" },
];
export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { userName, avatar } = useUser();
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-mark">s.</span>
        <span>
          SOCIAL<span className="brand-dot">.</span>
        </span>
      </NavLink>
      <div className="sidebar-label">ПРОСТРАНСТВО</div>
      <nav className="side-nav" aria-label="Основная навигация">
        {mainLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `side-link ${isActive ? "active" : ""}`
            }
          >
            <span className="side-icon">{item.icon}</span>
            {item.label}
            {item.to === "/create" && <span className="nav-plus">↗</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-label">СЕРВИСЫ</div>
        <NavLink
          to="/weather"
          className={({ isActive }) =>
            `side-link subtle ${isActive ? "active" : ""}`
          }
        >
          <span className="side-icon">☼</span>Погода
        </NavLink>
        <NavLink
          to="/currency"
          className={({ isActive }) =>
            `side-link subtle ${isActive ? "active" : ""}`
          }
        >
          <span className="side-icon">↗</span>Курсы валют
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `side-link subtle ${isActive ? "active" : ""}`
          }
        >
          <span className="side-icon">ⓘ</span>О проекте
        </NavLink>
        <button className="theme-switch" onClick={toggleTheme}>
          <span>{theme === "light" ? "☾" : "☀"}</span>
          <span>{theme === "light" ? "Тёмная тема" : "Светлая тема"}</span>
          <span className={`switch-track ${theme}`}>
            <i />
          </span>
        </button>
        <NavLink to="/profile" className="sidebar-user">
          <span className="avatar small">
            {avatar ? (
              <img src={avatar} alt="" />
            ) : (
              userName.slice(0, 1).toUpperCase()
            )}
          </span>
          <span className="user-copy">
            <b>{userName}</b>
            <small>@ksenia.dev</small>
          </span>
          <span className="user-more">···</span>
        </NavLink>
      </div>
    </aside>
  );
}
