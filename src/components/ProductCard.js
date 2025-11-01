
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <article className="product-card" role="listitem" aria-label={product.title}>
      <div className="media">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="body">
        <h2 className="title">{product.title}</h2>
        <p className="price">₹{product.price}</p>
        <button className="btn">Add to Cart</button>
      </div>
    </article>
  );
};

export default ProductCard;
