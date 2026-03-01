import React, { useState, useEffect } from "react";

function App() {

  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem("my_storage_key");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("my_storage_key", JSON.stringify(data));
  }, [data]);

  const addItem = () => {
    const newItem = { id: Date.now(), text: "Item " + (data.length + 1) };
    setData((prev) => [...prev, newItem]);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Auto-Persistent List</h1>

      <button
        onClick={addItem}
        className="bg-blue-500 text-white px-4 py-2 mb-4"
      >
        Add Item
      </button>

      <ul className="space-y-2">
        {data.map((item) => (
          <li key={item.id} className="border p-2 rounded">
            {item.text}
          </li>
        ))}
        {data.length === 0 && <li className="text-gray-500">No items yet</li>}
      </ul>
    </div>
  );
}

export default App;