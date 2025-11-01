
import React from "react";

const Filters = ({ onCategoryChange, onPriceChange, products }) => {
  const categories = Array.from(new Set(products.map((p) => p.category))).filter(Boolean);

  return (
    <div className="filters">
      <h2>Filters</h2>

      <section>
        <h3>Category</h3>
        <select onChange={(e) => onCategoryChange(e.target.value || "all")}>
          <option value="all">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </section>

      <section>
        <h3>Price</h3>
        <label>
          Max price:
          <input
            type="range"
            min="0"
            max="1000"
            defaultValue="1000"
            onChange={(e) => onPriceChange([0, Number(e.target.value)])}
            aria-label="Maximum price"
          />
        </label>
      </section>
    </div>
  );
};

export default Filters;
