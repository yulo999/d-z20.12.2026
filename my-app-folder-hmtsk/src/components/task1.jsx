import { useReducer } from "react";

const initialState = { count: 0 };

function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "RESET":
      return { count: 0 };
    default:
      return state;
  }
}

export default function Counter() {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div>
      <h3>Счётчик: {state.count}</h3>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>{" "}
      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>{" "}
      <button onClick={() => dispatch({ type: "RESET" })}>Сбросить</button>
    </div>
  );
}
