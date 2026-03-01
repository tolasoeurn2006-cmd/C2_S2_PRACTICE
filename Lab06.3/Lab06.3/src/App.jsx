import { useState } from 'react'
import './App.css'

function App() {
  const [items] = useState([])

  return (
    <div className='p-5'>
      <h1 className= "text-xl font-bold">Inbox</h1>

      {items.length === 0 ? (
        <p>No messages found</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index} className="border p-2 my-2">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )

 
}

export default App
