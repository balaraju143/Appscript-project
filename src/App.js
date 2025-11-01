import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import "./App.css";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 1000]); // simple example

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (err) {
        console.error("API error:", err);
      }
    };
    fetchProducts();
  }, []);

  
  const filtered = products.filter((p) => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" ? true : p.category === category;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchesQuery && matchesCategory && matchesPrice;
  });

  return (
    <div className="app">
      <Header onSearch={setQuery} />
      <main className="main-container">
        <aside className="sidebar">
          <Filters
            onCategoryChange={setCategory}
            onPriceChange={setPriceRange}
            products={products}
          />
        </aside>

        <section className="content">
          <h1 className="page-title">Products</h1>
          <ProductGrid products={filtered} />
        </section>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Your Store</footer>
    </div>
  );
}

export default App;

