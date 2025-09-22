import { useReducer } from "react";
import "./styles.css";

const reducer = (state, action) => {
  const { type } = action;

  switch (type) {
    case "increase": {
      const newCount = state.count + 1;
      const hasError = newCount > 5;
      return {
        ...state,
        count: hasError ? state.count : newCount,
        error: hasError ? "Max limit reached!" : null,
      };
    }
    case "decrease": {
      const newCount = state.count - 1;
      const hasError = newCount < 0;
      return {
        ...state,
        count: hasError ? state.count : newCount,
        error: hasError ? "Min limit reached!" : null,
      };
    }
  }
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, {
    count: 0,
    error: null,
  });
  return (
    <div className="App">
      <h1>Count: {state.count}</h1>
      {state?.error && <p className="error">{state.error}</p>}
      <button onClick={() => dispatch({ type: "increase" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrease" })}>Decrease</button>
    </div>
  );
}
