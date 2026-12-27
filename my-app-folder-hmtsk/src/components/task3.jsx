import { ThemeProvider, useTheme } from "../context/useTheme";

function Header() {
  const { theme } = useTheme();
  return (
    <header>
      <h3>Заголовок</h3>
      <p>Текущая тема: {theme === "light" ? "светлая" : "тёмная"}</p>
    </header>
  );
}

function MainContent() {
  const { theme } = useTheme();
  return (
    <main
      style={{
        background: theme === "dark" ? "#000000" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <p>Основной контент приложения</p>
    </main>
  );
}

function ThemeToggle() {
  const { toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>Переключить тему</button>;
}

export default function ThemeContextTask() {
  return (
    <ThemeProvider>
      <div style={{border: "1px solid #000000" }}>
        <Header />
        <MainContent />
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
