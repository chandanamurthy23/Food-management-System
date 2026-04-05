import React from "react";
import { FaStar } from "react-icons/fa";

export default function FoodCard({ food, onAdd }){
  return (
    <div className="card">
      <div className="imgbox">
        <img src={food.image} alt={food.name} />
        <div className="badge">
          {food.category === "soups" && "🍲"}
          {food.category === "breakfast" && "🍳"}
          {food.category === "pizza" && "🍕"}
          {food.category === "burger" && "🍔"}
          {food.category === "pasta" && "🍝"}
          {food.category === "main_course" && "🍛"}
          <span style={{marginLeft:6, color:"#111827"}}>{food.category.replace("_"," ")}</span>
        </div>
      </div>

      <div className="body">
        <div className="title">
          <h3 style={{margin:0, fontSize:16, fontWeight:800}}>{food.name}</h3>
          <div className="price">₹{food.price}</div>
        </div>

        <div className="meta">
          <span style={{display:"inline-flex",alignItems:"center",gap:6}}>
            <FaStar style={{color:"#f59e0b"}} /> {food.rating}
          </span>
          {" · "}
          <span>{food.veg ? "veg" : "non_veg"}</span>
        </div>

        <div className="pills">
          {food.tags.map(t => <span key={t} className="pill">{t}</span>)}
        </div>

        <button className="add" onClick={onAdd}>Add to Dish</button>
      </div>
    </div>
  );
}