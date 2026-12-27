export function themeReducer(state, action) {
  switch (action.type) {
    case "SET_THEME":
      return action.payload;
    case "TOGGLE_THEME":
      return state === "light" ? "dark" : "light";
    default:
      return state;
  }
}
