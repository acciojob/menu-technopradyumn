import React, { useState } from "react";
import Menu from "./Menu";
import "./styles.css";

const img = (name) => `https://placehold.co/300x200?text=${encodeURIComponent(name)}`;

const dishes = [
  { id: 1, name: "Pancakes", category: "breakfast", price: 120 },
  { id: 2, name: "Masala Omelette", category: "breakfast", price: 90 },
  { id: 3, name: "Veg Thali", category: "lunch", price: 180 },
  { id: 4, name: "Paneer Rice Bowl", category: "lunch", price: 160 },
  { id: 5, name: "Mango Shake", category: "shakes", price: 100 },
  { id: 6, name: "Chocolate Shake", category: "shakes", price: 110 },
];

function App() {
  const [items] = useState(dishes.map((d) => ({ ...d, image: img(d.name) })));
  const [category, setCategory] = useState("all");

  return (
    <div id="main">
      <h1>Our Menu</h1>
      <Menu items={items} category={category} onSelect={setCategory} />
    </div>
  );
}

export default App;
