import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("social-theme") || "light",
  );
  useEffect(() => {
    localStorage.setItem("social-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const toggleTheme = () =>
    setTheme((value) => (value === "light" ? "dark" : "light"));
  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value)
    throw new Error("useTheme должен использоваться внутри ThemeProvider");
  return value;
}
