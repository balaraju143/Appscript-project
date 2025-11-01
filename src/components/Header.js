
import React, { useState } from "react";

const Header = ({ onSearch }) => {
  const [q, setQ] = useState("");
  const submit = (e) => {
    e.preventDefault();
    onSearch(q);
  };
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">YourStore</div>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </nav>
        <form className="search" onSubmit={submit} role="search">
          <input
            type="search"
            placeholder="Search products..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </header>
  );
};

export default Header;
