
import React from "react";
import { Anchor, Menu, ShoppingBasket } from "lucide-react";

export default function Header({ onAdmin }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="OceanFresh home">
        <span className="brand-mark"><Anchor size={23} /></span>
        <span>
          ocean<span className="brand-accent">fresh</span>
          <small>FRESH FROM THE SEA</small>
        </span>
      </a>

      <nav className="desktop-nav">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Our products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="header-actions">
        <button className="admin-link" onClick={onAdmin}>
          <Menu size={17} /> Manage products
        </button>
        <a className="basket-link" href="#products" aria-label="Browse products">
          <ShoppingBasket size={19} />
        </a>
      </div>
    </header>
  );
}
