import React from "react";
import { GiHotMeal, GiNoodles, } from "react-icons/gi";
import { LuSoup } from "react-icons/lu";
import { MdFreeBreakfast } from "react-icons/md";
import { FaPizzaSlice, FaHamburger } from "react-icons/fa";

const CATS = [
  {key:"all", label:"All", icon:<GiHotMeal/>},
  {key:"breakfast", label:"breakfast", icon:<MdFreeBreakfast/>},
  {key:"soups", label:"soups", icon:<LuSoup/>},
  {key:"pasta", label:"pasta", icon:<GiNoodles/>},
  {key:"main_course", label:"main_course", icon:<GiHotMeal/>},
  {key:"pizza", label:"pizza", icon:<FaPizzaSlice/>},
  {key:"burger", label:"burger", icon:<FaHamburger/>},
];

export default function CategoryFilter({selected, onSelect}){
  return (
    <div className="filters">
      {CATS.map(c=>(
        <button
          key={c.key}
          className={`chip ${selected===c.key ? "active":""}`}
          onClick={()=>onSelect(c.key)}
          aria-pressed={selected===c.key}
        >
          <span style={{fontSize:18}}>{c.icon}</span>
          <span style={{textTransform:"capitalize"}}>{c.label}</span>
        </button>
      ))}
    </div>
  );
}