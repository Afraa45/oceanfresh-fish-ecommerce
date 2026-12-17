import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ProductCard({ product }) {
  const available = product.stockQuantity > 0;
  return <article className="product-card">
    <div className="product-image-wrap">
      <img src={product.imageUrl} alt={product.name} loading="lazy"
        onError={(event) => { event.currentTarget.src = "https://placehold.co/600x420/e8f1ed/315c55?text=Fresh+Seafood"; }}/>
      <span className={`stock-pill ${available ? "available" : "sold-out"}`}>{available ? "In stock" : "Sold out"}</span>
    </div>
    <div className="product-info">
      <span className="eyebrow">{product.category}</span>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-bottom">
        <strong>₹{Number(product.price).toLocaleString("en-IN")}<small> / kg</small></strong>
        <span className="stock-count">{available ? `${product.stockQuantity} available` : "Currently unavailable"}</span>
      </div>
      <a className="card-arrow" href="#manage" aria-label="Manage products"><ArrowUpRight size={17}/></a>
    </div>
  </article>;
}
