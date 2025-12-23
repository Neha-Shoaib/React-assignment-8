import { useState } from "react";

export default function FruitList() {
  // fruits array in state
  const [fruits, setFruits] = useState([
    "Mango 🥭",
    "Banana 🍌",
    "Apple 🍎",
    "Orange 🍊",
    "Grape 🍇",
  ]);

  // new fruit input value (string)
  const [newFruit, setNewFruit] = useState("");

  // handle add fruit
  const addFruit = () => {
    if (!newFruit.trim()) return; 

    setFruits([...fruits, newFruit]); 
    setNewFruit(""); 
  };

  return (
    <div className="container">
      <hr />
      <h1 className="title">Fruit List</h1>

      <ul className="list">
        {fruits.map((fruit, index) => (
          <li key={index} className="item">
            {fruit}
          </li>
        ))}
      </ul>

      <input
        type="text"
        placeholder="Add fruit..."
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
      />

      <button onClick={addFruit} disabled={!newFruit.trim()}>
        Add
      </button>
    </div>
  );
}
