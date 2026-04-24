import React from "react";
import "./FilterBar.css";

function FilterBar({ categories, activeFilter, onFilterChange }) {
  return (
    <nav className="filter-bar">

      {categories.map((category) => (
        <button
          key={category}

          className={`filter-btn ${activeFilter === category ? "active" : ""}`}

          onClick={() => onFilterChange(category)}
        >
          {category}
        </button>
      ))}

    </nav>
  );
}

export default FilterBar;
