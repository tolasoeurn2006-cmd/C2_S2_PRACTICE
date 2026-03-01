import React, { useState, useEffect } from "react";

function App() {
  // Load items from localStorage initially
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem("todo_data");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Save items to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("todo_data", JSON.stringify(items));
  }, [items]);

  // Add item (for testing delete)
  const addItem = (text) => {
    const newItem = { id: Date.now(), text };
    setItems((prev) => [...prev, newItem]);
  };

  // DELETE logic
  const deleteItem = (id) => {
    const filtered = items.filter((item) => item.id !== id);
    setItems(filtered); // update state
    localStorage.setItem("todo_data", JSON.stringify(filtered)); // update storage
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Todo List (Delete Example)</h1>

      {/* Add item for testing */}
      <button
        onClick={() => addItem("New Task " + (items.length + 1))}
        className="bg-blue-500 text-white px-4 py-2 mb-4"
      >
        Add Task
      </button>

      <ul className="space-y-2">
        {items.length > 0 ? (
          items.map((item) => (
            <li
              key={item.id}
              className="border p-2 rounded flex justify-between items-center"
            >
              <span>{item.text}</span>
              <button
                onClick={() => deleteItem(item.id)}
                className="text-red-500 font-bold"
              >
                Delete
              </button>
            </li>
          ))
        ) : (
          <li className="text-gray-500">No tasks available</li>
        )}
      </ul>
    </div>
  );
}

export default App;