import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import FoodCard from "./components/FoodCard.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import foods from "./data/foods.js";

export default function App(){
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [drawer, setDrawer] = useState(false);

  // --- Cart state (simple, no backend) ---
  const [cart, setCart] = useState([]); // [{id, qty}]

  const itemsById = useMemo(() => {
    const map = new Map();
    foods.forEach(f => map.set(f.id, f));
    return map;
  }, []);

  const cartDetailed = cart.map(c => ({ ...itemsById.get(c.id), qty: c.qty }));
  const subtotal = cartDetailed.reduce((s,i)=> s + i.price * i.qty, 0);
  const delivery = cart.length ? 49 : 0;
  const tax = +(subtotal * 0.05).toFixed(2);
  const total = subtotal + delivery + tax;

  const addToCart = (id) => {
    setCart(prev=>{
      const found = prev.find(p=>p.id===id);
      if(found) return prev.map(p=> p.id===id ? {...p, qty: p.qty+1} : p);
      return [...prev, {id, qty:1}];
    });
    setDrawer(true);
  };
  const inc = id => setCart(prev=> prev.map(p=> p.id===id ? {...p, qty:p.qty+1}:p));
  const dec = id => setCart(prev=> prev.map(p=> p.id===id ? {...p, qty: Math.max(1,p.qty-1)}:p));
  const remove = id => setCart(prev=> prev.filter(p=> p.id!==id));
  const clearAll = () => setCart([]);

  // filtering
  const visible = foods.filter(f=>{
    const inCat = category==="all" ? true : f.category===category;
    const q = query.trim().toLowerCase();
    const inQuery = !q ? true :
      f.name.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q) ||
      f.tags.some(t=> t.toLowerCase().includes(q));
    return inCat && inQuery;
  });

  return (
    <>
      <Navbar
        query={query}
        onQuery={setQuery}
        onOpenCart={()=>setDrawer(true)}
        count={cart.reduce((s,c)=>s+c.qty,0)}
      />

      <main className="container" style={{paddingTop:16, paddingBottom:40}}>
        <CategoryFilter selected={category} onSelect={setCategory} />
        <div className="grid" style={{marginTop:8}}>
          {visible.map(food=>(
            <FoodCard key={food.id} food={food} onAdd={()=>addToCart(food.id)} />
          ))}
        </div>
      </main>

      <CartDrawer
        open={drawer}
        onClose={()=>setDrawer(false)}
        items={cartDetailed}
        subtotal={subtotal}
        tax={tax}
        delivery={delivery}
        total={total}
        inc={inc}
        dec={dec}
        remove={remove}
        clearAll={clearAll}
      />

      {/* Keep routes for extensibility (Home only) */}
      <Routes>
        <Route path="*" element={null} />
      </Routes>
    </>
  );
}