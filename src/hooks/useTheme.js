import { useState, useEffect } from "react";

export const useTheme = () => {
  // Named export
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("trade-diary-theme");
    return savedTheme || "light";
  });

  useEffect(() => {
    localStorage.setItem("trade-diary-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
};

// No default export needed for hooks
