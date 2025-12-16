import React, { useState } from "react";
import TodosList from "./TodosList";

function App() {
  const [showTodos, setShowTodos] = useState(true);

  return (
    <div>
      {showTodos ? (
        <TodosList onUnmount={() => setShowTodos(false)} />
      ) : (
        <h3>Todos have been unmounted.</h3>
      )}
    </div>
  );
}

export default App;