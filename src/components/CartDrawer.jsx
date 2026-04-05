import React from "react";

export default function CartDrawer({
  open, onClose,
  items, subtotal, tax, delivery, total,
  inc, dec, remove, clearAll
}){
  return (
    <div className={`drawer ${open ? "open":""}`} aria-hidden={!open}>
      <div className="backdrop" onClick={onClose} />
      <aside className="panel" role="dialog" aria-label="Order Items">
        <header>
          <strong>Order Items</strong>
          <div style={{display:"flex", gap:8}}>
            <button className="remove" onClick={clearAll}>Clear</button>
            <button className="remove" onClick={onClose}>✕</button>
          </div>
        </header>

        <div className="cart-list">
          {items.length===0 && <div style={{color:"#6b7280", textAlign:"center", padding:"24px 8px"}}>Your cart is empty</div>}
          {items.map(it=>(
            <div key={it.id} className="cart-row">
              <img src={it.image} alt={it.name}/>
              <div>
                <div style={{fontWeight:700}}>{it.name}</div>
                <div style={{fontSize:13, color:"#6b7280"}}>₹{it.price} • {it.veg?"veg":"non_veg"}</div>
              </div>
              <div style={{display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8}}>
                <div className="qty">
                  <button onClick={()=>dec(it.id)}>-</button>
                  <div>{it.qty}</div>
                  <button onClick={()=>inc(it.id)}>+</button>
                </div>
                <button className="remove" onClick={()=>remove(it.id)} title="Remove">🗑</button>
              </div>
            </div>
          ))}
        </div>

        <div className="summary">
          <div className="line"><span>Subtotal</span><strong>₹{subtotal}</strong></div>
          <div className="line"><span>Delivery Fee</span><strong>₹{delivery}</strong></div>
          <div className="line"><span>Taxes (5%)</span><strong>₹{tax}</strong></div>
          <div className="line" style={{fontWeight:800, fontSize:18}}><span>Total</span><span>₹{total}</span></div>
        </div>

        <button className="place" onClick={()=>alert("Order placed (demo)")}>Place Order</button>
      </aside>
    </div>
  );
}