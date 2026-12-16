import { useRef, useState } from "react";
import { useUser } from "../context/UserContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
export default function Settings() {
  const { userName, handle, bio, avatar, updateUser } = useUser();
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState(userName);
  const [userHandle, setUserHandle] = useState(handle);
  const [description, setDescription] = useState(bio);
  const [message, setMessage] = useState("");
  const fileRef = useRef(null);
  function save(e) {
    e.preventDefault();
    if (!name.trim() || !userHandle.trim()) {
      setMessage("Имя и логин не могут быть пустыми.");
      return;
    }
    updateUser({
      userName: name.trim(),
      handle: userHandle.trim().replace(/^@/, ""),
      bio: description.trim(),
    });
    setMessage("Изменения сохранены.");
  }
  function changeAvatar(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Выберите файл изображения.");
      return;
    }
    if (file.size > 1024 * 1024) {
      setMessage("Размер изображения не должен превышать 1 МБ.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateUser({ avatar: reader.result });
      setMessage("Фотография обновлена.");
    };
    reader.readAsDataURL(file);
  }
  return (
    <section className="settings-page">
      <div className="eyebrow">ПЕРСОНАЛИЗАЦИЯ</div>
      <h1>
        Настройки<span className="heading-mark">.</span>
      </h1>
      <p className="page-lead">
        Настройте пространство так, чтобы оно ощущалось вашим.
      </p>
      <div className="settings-grid">
        <form className="settings-card" onSubmit={save}>
          <div className="settings-card-heading">
            <div>
              <span className="eyebrow">01 / ПРОФИЛЬ</span>
              <h2>Личная информация</h2>
            </div>
            <span className="settings-icon">◎</span>
          </div>
          <div className="avatar-settings">
            <div className="avatar profile-avatar">
              {avatar ? (
                <img src={avatar} alt="" />
              ) : (
                name.slice(0, 1).toUpperCase()
              )}
            </div>
            <div>
              <b>Фото профиля</b>
              <p>JPG или PNG, не более 1 МБ.</p>
              <button
                className="text-link"
                type="button"
                onClick={() => fileRef.current?.click()}
              >
                Загрузить фотографию ↗
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                hidden
                onChange={changeAvatar}
              />
              {avatar && (
                <button
                  className="text-link remove-link"
                  type="button"
                  onClick={() => updateUser({ avatar: "" })}
                >
                  Удалить
                </button>
              )}
            </div>
          </div>
          <label className="field-label">
            Имя
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
            />
          </label>
          <label className="field-label">
            Логин
            <input
              value={userHandle}
              onChange={(e) => setUserHandle(e.target.value)}
              maxLength={30}
            />
          </label>
          <label className="field-label">
            О себе
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={180}
            />
          </label>
          <button className="button button-dark" type="submit">
            Сохранить изменения ↗
          </button>
          {message && <p className="settings-message">{message}</p>}
        </form>
        <section className="settings-card">
          <div className="settings-card-heading">
            <div>
              <span className="eyebrow">02 / ИНТЕРФЕЙС</span>
              <h2>Внешний вид</h2>
            </div>
            <span className="settings-icon">◐</span>
          </div>
          <p className="settings-description">
            Выберите оформление, которое комфортно именно сейчас.
          </p>
          <div className="theme-options">
            <button
              className={
                theme === "light" ? "theme-option chosen" : "theme-option"
              }
              onClick={() => setTheme("light")}
            >
              <span className="theme-preview light-preview">
                <i />
              </span>
              <b>Светлая</b>
              <small>Мягкий дневной свет</small>
              {theme === "light" && <span className="checkmark">✓</span>}
            </button>
            <button
              className={
                theme === "dark" ? "theme-option chosen" : "theme-option"
              }
              onClick={() => setTheme("dark")}
            >
              <span className="theme-preview dark-preview">
                <i />
              </span>
              <b>Тёмная</b>
              <small>Спокойный вечерний режим</small>
              {theme === "dark" && <span className="checkmark">✓</span>}
            </button>
          </div>
          <div className="settings-info">
            <b>Ваши данные хранятся локально</b>
            <p>
              Профиль, публикации и реакции сохраняются в браузере на этом
              устройстве. Для синхронизации между устройствами понадобится
              серверная часть.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}
