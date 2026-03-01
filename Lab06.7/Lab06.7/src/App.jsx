import { useState, useEffect } from "react";

function App() {
  // Load list from localStorage
  const [list, setList] = useState(() => {
    try {
      const stored = localStorage.getItem("todo_data");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem("todo_data", JSON.stringify(list));
  }, [list]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const task = { id: Date.now(), text: newTask };
    setList((prev) => [...prev, task]);
    setNewTask("");
  };

  const filteredList = list.filter((item) =>
    item.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-2">Todo List</h1>

      {/* Add Task */}
      <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task"
          className="border p-2 flex-1"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">
          Add
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      {/* Task List */}
      <ul>
        {filteredList.map((item) => (
          <li key={item.id} className="border-b py-1">
            {item.text}
          </li>
        ))}
        {filteredList.length === 0 && (
          <li className="text-gray-500">No tasks found</li>
        )}
      </ul>
    </div>
  );
}

export default App;