import { useReducer } from "react";
import { themeReducer } from "../reducers/themeReducer";

export default function ThemeToggle() {
  const [theme, dispatch] = useReducer(themeReducer, "light");

  return (
    <div
      style={{
        padding: "20px",
        background: theme === "dark" ? "#333" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        border: "1px solid #ccc",
      }}
    >
      <button onClick={() => dispatch({ type: "SET_THEME", payload: "light" })}>
        ☀️ Светлая
      </button>{" "}
      <button onClick={() => dispatch({ type: "SET_THEME", payload: "dark" })}>
        🌙 Тёмная
      </button>
      <p>Текущая тема: {theme === "light" ? "светлая" : "тёмная"}</p>
    </div>
  );
}
