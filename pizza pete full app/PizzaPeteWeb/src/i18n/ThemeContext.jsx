import { useEffect } from "react";

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    localStorage.removeItem("pizza-theme");
  }, []);
  return children;
}
