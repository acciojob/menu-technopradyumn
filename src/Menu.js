import React from "react";

const categories = ["breakfast", "lunch", "shakes"];

function Menu({ items, category, onSelect }) {
  const visible =
    category === "all" ? items : items.filter((i) => i.category === category);

  return (
    <>
      <div className="filters">
        {categories.map((c, index) => (
          <button key={c} id={`filter-btn-${index + 1}`} onClick={() => onSelect(c)}>
            {c[0].toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {visible.map((item) => (
          <div
            key={item.id}
            className="menu-item"
            data-test-id={`menu-item-${item.category}`}
          >
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.category}</p>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Menu;
