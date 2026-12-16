import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext(null);
const DEFAULT_USER = {
  id: "current-user",
  userName: "Ксения",
  handle: "ksenia.dev",
  bio: "Учусь создавать цифровые продукты и делюсь тем, что вдохновляет.",
  avatar: "",
};

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return {
        ...DEFAULT_USER,
        ...JSON.parse(localStorage.getItem("social-user") || "{}"),
        id: "current-user",
      };
    } catch {
      return DEFAULT_USER;
    }
  });
  useEffect(
    () => localStorage.setItem("social-user", JSON.stringify(user)),
    [user],
  );
  const updateUser = (patch) =>
    setUser((current) => ({ ...current, ...patch }));
  return (
    <UserContext.Provider value={{ ...user, user, updateUser, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
export function useUser() {
  const value = useContext(UserContext);
  if (!value)
    throw new Error("useUser должен использоваться внутри UserProvider");
  return value;
}
