import React, { useState } from "react";

function App() {
  // Tasks state
  const [tasks, setTasks] = useState([
    { id: 1, text: "Buy milk", isCompleted: false },
    { id: 2, text: "Study React", isCompleted: true },
    { id: 3, text: "Workout", isCompleted: false },
  ]);

  // Toggle isCompleted
  const handleToggle = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  // Child Component inside the same file
  const TaskItem = ({ data, onToggle }) => {
    return (
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={data.isCompleted}
          onChange={() => onToggle(data.id)}
        />
        <span className={data.isCompleted ? "line-through text-gray-400" : ""}>
          {data.text}
        </span>
      </div>
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Todo List (Toggle Example)</h1>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskItem data={task} onToggle={handleToggle} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;