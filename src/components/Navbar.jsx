import React from "react";
import { CiSearch } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";

export default function Navbar({ query, onQuery, onOpenCart, count }){
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-badge">🍽</div>
          <div>Order <span style={{color:"var(--brand)"}}>Now</span></div>
        </div>

        <div className="search">
          <CiSearch className="icon" />
          <input
            placeholder="Search by name or tag..."
            value={query}
            onChange={(e)=>onQuery(e.target.value)}
          />
        </div>

        <div className="right-actions">
          <button className="cart-btn" onClick={onOpenCart} aria-label="Open cart">
            <FaShoppingCart />
            <span>Cart</span>
            <span className="count-dot">{count}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}