import { useState } from "react";

function App() {
  const [tasks] = useState(() => {
    try {
      const storedData = localStorage.getItem("todo_data");

      if (!storedData) return [];

      const parsedData = JSON.parse(storedData);

      // Ensure it's actually an array
      return Array.isArray(parsedData) ? parsedData : [];
    } catch (error) {
      console.error("Error reading localStorage:", error);
      return [];
    }
  });

  return (
    <div>
      <h1>Todo List</h1>
      {tasks.map((task, index) => (
        <p key={index}>{task}</p>
      ))}
    </div>
  );
}

export default App;
