import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useUser } from "./UserContext.jsx";

const PostsContext = createContext(null);
const seedUsers = [
  {
    id: "u-maria",
    name: "Мария Соколова",
    handle: "maria.design",
    avatar: "https://i.pravatar.cc/120?img=47",
    role: "Продуктовый дизайнер",
  },
  {
    id: "u-artem",
    name: "Артём Волков",
    handle: "artem.codes",
    avatar: "https://i.pravatar.cc/120?img=12",
    role: "Frontend-разработчик",
  },
  {
    id: "u-lena",
    name: "Елена Миронова",
    handle: "lena.notes",
    avatar: "https://i.pravatar.cc/120?img=44",
    role: "Студентка · иллюстратор",
  },
  {
    id: "u-dan",
    name: "Даниил Ким",
    handle: "dan.builds",
    avatar: "https://i.pravatar.cc/120?img=13",
    role: "Разработчик",
  },
  {
    id: "u-anya",
    name: "Анна Белова",
    handle: "anya.reads",
    avatar: "https://i.pravatar.cc/120?img=49",
    role: "Автор и редактор",
  },
];
const seedPosts = [
  {
    id: "seed-1",
    authorId: "u-maria",
    author: "Мария Соколова",
    handle: "maria.design",
    avatar: seedUsers[0].avatar,
    topic: "Дизайн",
    date: "Сегодня · 10:24",
    title: "Хороший интерфейс начинается с внимания",
    text: "Последние пару недель пересматриваю свои дизайн-процессы и всё чаще возвращаюсь к простой мысли: прежде чем добавлять новый элемент, нужно понять, какую задачу он решает. Иногда лучший редизайн — это убрать лишнее.",
    accent: "peach",
  },
  {
    id: "seed-2",
    authorId: "u-artem",
    author: "Артём Волков",
    handle: "artem.codes",
    avatar: seedUsers[1].avatar,
    topic: "Программирование",
    date: "Сегодня · 09:12",
    title: "Маленькие компоненты — большая разница",
    text: "Когда компонент отвечает за одну понятную вещь, его проще тестировать, переиспользовать и объяснять команде. Сегодня как раз разбирал большой компонент на несколько небольших — код стал заметно спокойнее.",
    accent: "lime",
  },
  {
    id: "seed-3",
    authorId: "u-lena",
    author: "Елена Миронова",
    handle: "lena.notes",
    avatar: seedUsers[2].avatar,
    topic: "Творчество",
    date: "Вчера · 20:46",
    title: "Собираю визуальный дневник этой весны",
    text: "Цветовые сочетания, случайные вывески, фактуры стен и тени от деревьев. Кажется, я наконец нашла формат заметок, который помогает замечать детали вокруг, а не просто копить картинки.",
    accent: "lavender",
  },
  {
    id: "seed-4",
    authorId: "u-dan",
    author: "Даниил Ким",
    handle: "dan.builds",
    avatar: seedUsers[3].avatar,
    topic: "Технологии",
    date: "Вчера · 17:03",
    title: "Что я понял после недели без уведомлений",
    text: "Оставил только действительно важные уведомления. Сначала было непривычно, потом оказалось, что я стал чаще заканчивать задачи и реже переключаться между контекстами. Рекомендую попробовать хотя бы на один день.",
    accent: "blue",
  },
  {
    id: "seed-5",
    authorId: "u-anya",
    author: "Анна Белова",
    handle: "anya.reads",
    avatar: seedUsers[4].avatar,
    topic: "Образование",
    date: "Понедельник · 14:30",
    title: "Учиться лучше маленькими итерациями",
    text: "Вместо марафона на пять часов пробую заниматься по 35–40 минут и сразу применять материал на практике. Прогресс ощущается намного лучше, особенно когда в конце есть маленький законченный результат.",
    accent: "peach",
  },
  {
    id: "seed-6",
    authorId: "u-artem",
    author: "Артём Волков",
    handle: "artem.codes",
    avatar: seedUsers[1].avatar,
    topic: "Обсуждения",
    date: "Понедельник · 11:08",
    title: "Какой навык оказался самым полезным?",
    text: "Для меня это умение читать чужой код. Документация, аккуратные коммиты и небольшие эксперименты помогают быстрее разобраться даже в незнакомом проекте. А что сильнее всего помогло вам?",
    accent: "lime",
  },
  {
    id: "seed-7",
    authorId: "u-maria",
    author: "Мария Соколова",
    handle: "maria.design",
    avatar: seedUsers[0].avatar,
    topic: "Дизайн",
    date: "Воскресенье · 16:52",
    title: "Не каждый экран должен кричать",
    text: "Выразительность не обязательно означает много цветов и эффектов. Иногда достаточно одной сильной типографической детали, ясной сетки и хорошего ритма отступов.",
    accent: "lavender",
  },
  {
    id: "seed-8",
    authorId: "u-lena",
    author: "Елена Миронова",
    handle: "lena.notes",
    avatar: seedUsers[2].avatar,
    topic: "Личный блог",
    date: "Воскресенье · 12:15",
    title: "Небольшое напоминание себе",
    text: "Не обязательно видеть весь маршрут, чтобы сделать следующий шаг. Сегодня просто заканчиваю то, что давно откладывала, и этого достаточно.",
    accent: "blue",
  },
];
const TOPICS = [
  "Все темы",
  "Программирование",
  "Технологии",
  "Образование",
  "Творчество",
  "Дизайн",
  "Личный блог",
  "Обсуждения",
];
const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export function PostsProvider({ children }) {
  const { id: currentUserId, userName, handle, avatar } = useUser();
  const [posts, setPosts] = useState(
    () => read("social-posts", null) || seedPosts,
  );
  const [actions, setActions] = useState(() => read("social-actions", {}));
  const [reposts, setReposts] = useState(() => read("social-reposts", []));
  useEffect(
    () => localStorage.setItem("social-posts", JSON.stringify(posts)),
    [posts],
  );
  useEffect(
    () => localStorage.setItem("social-actions", JSON.stringify(actions)),
    [actions],
  );
  useEffect(
    () => localStorage.setItem("social-reposts", JSON.stringify(reposts)),
    [reposts],
  );

  const getAction = (postId) =>
    actions[postId] || {
      liked: false,
      reposted: false,
      bookmarked: false,
      comments: [],
    };
  const toggleAction = (postId, key) =>
    setActions((prev) => {
      const current = prev[postId] || {
        liked: false,
        reposted: false,
        bookmarked: false,
        comments: [],
      };
      return { ...prev, [postId]: { ...current, [key]: !current[key] } };
    });
  const addComment = (postId, text) =>
    setActions((prev) => {
      const current = prev[postId] || {
        liked: false,
        reposted: false,
        bookmarked: false,
        comments: [],
      };
      const comment = {
        id: `c-${Date.now()}`,
        authorId: currentUserId,
        author: userName,
        handle,
        avatar,
        text: text.trim(),
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        [postId]: { ...current, comments: [...current.comments, comment] },
      };
    });
  const deleteComment = (postId, commentId) =>
    setActions((prev) => {
      const current = prev[postId];
      if (!current) return prev;
      return {
        ...prev,
        [postId]: {
          ...current,
          comments: current.comments.filter(
            (c) => c.id !== commentId || c.authorId !== currentUserId,
          ),
        },
      };
    });
  const createPost = ({ title, text, topic }) =>
    setPosts((prev) => [
      {
        id: `post-${Date.now()}`,
        authorId: currentUserId,
        author: userName,
        handle,
        avatar,
        title: title.trim(),
        text: text.trim(),
        topic,
        date: "Только что",
        createdAt: new Date().toISOString(),
        accent: "lime",
      },
      ...prev,
    ]);
  const updatePost = (id, patch) =>
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id && p.authorId === currentUserId
          ? { ...p, ...patch, updatedAt: new Date().toISOString() }
          : p,
      ),
    );
  const deletePost = (id) =>
    setPosts((prev) =>
      prev.filter((p) => p.id !== id || p.authorId !== currentUserId),
    );
  const toggleRepost = (postId) => {
    setReposts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [postId, ...prev],
    );
    toggleAction(postId, "reposted");
  };
  const value = useMemo(
    () => ({
      posts,
      actions,
      reposts,
      seedUsers,
      topics: TOPICS,
      getAction,
      toggleAction,
      addComment,
      deleteComment,
      createPost,
      updatePost,
      deletePost,
      toggleRepost,
      currentUserId,
    }),
    [posts, actions, reposts, currentUserId, userName, handle, avatar],
  );
  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}
export function usePosts() {
  const value = useContext(PostsContext);
  if (!value)
    throw new Error("usePosts должен использоваться внутри PostsProvider");
  return value;
}
