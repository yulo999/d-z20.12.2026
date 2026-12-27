import Counter from "./components/task1";
import ThemeToggle from "./components/task2";
import ThemeContextTask from "./components/task3";

function App() {
  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <section>
        <h2>Задача 1 Counter</h2>
        <Counter />
      </section>

      <hr />

      <section>
        <h2>Задача 2 ThemeToggle</h2>
        <ThemeToggle />
      </section>

      <hr />

      <section>
        <h2>Задача 3 ThemeContext</h2>
        <ThemeContextTask />
      </section>
    </div>
  );
}

export default App;
